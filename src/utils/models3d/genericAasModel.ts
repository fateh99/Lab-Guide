import * as THREE from 'three';
import type {
  Instrument3DAssembly,
  Instrument3DCameraPreset,
  Instrument3DPartHandle,
  Instrument3DPartMetadata,
} from '../../types/instrument3DModel';
import { countObjectTriangles, registerInstrumentPart } from '../instrument3DGlbLoader';

/**
 * Standard bilingual metadata for the 6 modular sub-assemblies of AAS (`Generic_aas` / `generic_aas`).
 */
export const partsMeta: Record<string, Instrument3DPartMetadata> = {
  aas_optical_frame: {
    id: 'aas_optical_frame',
    nameAr: 'الهيكل البصري وحجرة العداد',
    nameEn: 'Optical Frame & Electronics Base',
    roleAr:
      'يوفر قاعدة مكتبية متينة معزولة حرارياً تضم إلكترونيات التحكم وإمداد الغازات وحجرة التذرية المفتوحة للهب في المنتصف، مع شاشة عرض رقمية للامتصاصية وطول الموجة.',
    roleEn:
      'Provides a rigid, thermally isolated benchtop base housing power electronics, gas controls, the recessed flame atomization bay, and live absorbance/wavelength readout.',
    specsAr: 'هيكل معدني مطفي • غرفة لهب معزولة • شاشة Abs / λ رقمية',
    specsEn: 'Matte Alloy Frame • Isolated Flame Bay • Live Abs / λ Readout',
    accentHex: '#64748B',
    explodeOffset: [0, 0, 0],
  },
  aas_hcl_turret: {
    id: 'aas_hcl_turret',
    nameAr: 'برج مصابيح الكاثود المجوف',
    nameEn: 'Hollow Cathode Lamp Turret',
    roleAr:
      'قرص دوّار آلي يضم 6 مصابيح كاثود مجوف (HCL) مخصصة لعناصر مختلفة؛ يبعث المصباح النشط طيف الانبعاث المميز للعنصر المطلوب قياسه بدقة عالية.',
    roleEn:
      'Automated 6-lamp carousel housing element-specific Hollow Cathode Lamps (HCL) that emit sharp resonant spectral lines matching the target metal analyte.',
    specsAr: 'برج 6 مصابيح دوّار • اختيار ومحاذاة آلية • نوافذ كوارتز',
    specsEn: '6-Lamp Rotary Turret • Auto-Alignment • Quartz Windows',
    accentHex: '#F59E0B',
    explodeOffset: [-0.64, 0.56, 0.08],
  },
  aas_burner_spray: {
    id: 'aas_burner_spray',
    nameAr: 'الموقد الخطي وحجرة الرذاذ والمرذاذ',
    nameEn: 'Burner Head, Spray Chamber & Nebulizer',
    roleAr:
      'يحوّل المرذاذ العينة السائلة إلى رذاذ دقيق يمتزج بغازَي الوقود والمؤكسد داخل حجرة الرذاذ الخاملة، ثم يُغذّى نحو رأس الموقد الخطي لتشكيل لهب مستقر يذرّر العناصر.',
    roleEn:
      'Nebulizes liquid sample into a fine aerosol mixed with fuel and oxidant inside an inert spray chamber before feeding the linear slot burner head to atomize analytes in the flame.',
    specsAr: 'رأس موقد تيتانيوم 10 cm • حجرة PTFE خاملة • لهب هواء/أسيتيلين',
    specsEn: '10 cm Titanium Slot Burner • Inert PTFE Chamber • Air/C2H2 Flame',
    accentHex: '#0EA5E9',
    explodeOffset: [0, 0.42, 0.62],
  },
  aas_safety_shield: {
    id: 'aas_safety_shield',
    nameAr: 'درع الحماية الأمامي للهب',
    nameEn: 'Flame Safety Shield',
    roleAr:
      'يحمي المشغّل من وهج الأشعة فوق البنفسجية والحرارة المباشرة ورذاذ اللهب عبر لوح شفاف داكن مرشح للأشعة، مزوّد بحساس أمان يقطع الغاز عند فتحه.',
    roleEn:
      'Shields operators from intense UV radiation, direct heat, and flame flashback via a dark tinted safety visor equipped with an automatic interlock sensor.',
    specsAr: 'درع شفاف داكن مرشّح UV • فتح/إغلاق أمامي • قفل أمان Interlock',
    specsEn: 'UV-Tinted Safety Visor • Hinged Front Access • Interlock Switch',
    accentHex: '#0D9488',
    explodeOffset: [0, 0.06, 0.98],
  },
  aas_monochromator: {
    id: 'aas_monochromator',
    nameAr: 'الموحّد اللوني ومحزوز الحيود',
    nameEn: 'Monochromator & Diffraction Grating',
    roleAr:
      'يعزل خط الامتصاص الطيفي المطلوب بدقة عالية عبر مرايا مقعرة ومحزوز حيود شبكي دقيق، مانعاً تداخل الخطوط الطيفية الأخرى قبل وصول الضوء إلى الكاشف.',
    roleEn:
      'Isolates the narrow target analytical wavelength using concave mirrors and a precision diffraction grating, rejecting stray radiation before detection.',
    specsAr: 'تصميم Czerny-Turner • محزوز حيود 1800 خط/mm • شقوق آلية',
    specsEn: 'Czerny-Turner Optics • 1800 lines/mm Grating • Auto Slits',
    accentHex: '#6366F1',
    explodeOffset: [0.62, 0.58, -0.06],
  },
  aas_pmt_detector: {
    id: 'aas_pmt_detector',
    nameAr: 'كاشف الأنبوب المضاعف الضوئي (PMT)',
    nameEn: 'PMT Detector',
    roleAr:
      'يقيس شدة الضوء النافذ من اللهب بعد مروره بالموحّد اللوني ويضخّم الإشارة الفوتونية الضعيفة إلكترونياً لتحويلها إلى قيمة امتصاصية دقيقة مرتبطة بتركيز العنصر.',
    roleEn:
      'Measures attenuated light intensity exiting the monochromator and multiplies faint photon fluxes into crisp electrical signals proportional to elemental concentration.',
    specsAr: 'أنبوب مضاعف ضوئي PMT • نطاق 185–900 nm • ضوضاء منخفضة',
    specsEn: 'Photomultiplier Tube • 185–900 nm Range • Low Dark Current',
    accentHex: '#14B8A6',
    explodeOffset: [0.68, 0.14, 0.56],
  },
};

export const cameraPreset: Instrument3DCameraPreset = {
  viewDirection: [2.05, 0.95, 3.05],
  fovDeg: 36,
  targetHeightFill: 0.66,
  usableHeightMarginFactor: 0.94,
  targetWidthFill: 0.86,
};

function createAasDisplayTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 176;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#07111d';
    ctx.fillRect(0, 0, 512, 176);
    ctx.strokeStyle = 'rgba(20, 184, 166, 0.45)';
    ctx.lineWidth = 4;
    ctx.strokeRect(8, 8, 496, 160);
    ctx.fillStyle = '#f59e0b';
    ctx.fillRect(20, 22, 10, 132);
    ctx.fillStyle = '#94a3b8';
    ctx.font = 'bold 20px ui-monospace, monospace';
    ctx.fillText('FLAME AAS • HCL TURRET', 44, 48);
    ctx.fillStyle = '#f8fafc';
    ctx.font = 'bold 42px ui-monospace, monospace';
    ctx.fillText('0.4281 Abs', 44, 102);
    ctx.fillStyle = '#38bdf8';
    ctx.font = '600 20px ui-monospace, monospace';
    ctx.fillText('λ 228.8 nm (Cd) • AIR/C2H2', 44, 146);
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
    grad.addColorStop(0, '#38bdf8');
    grad.addColorStop(0.28, '#6366f1');
    grad.addColorStop(0.55, '#14b8a6');
    grad.addColorStop(0.8, '#f59e0b');
    grad.addColorStop(1, '#38bdf8');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 256, 256);
    ctx.strokeStyle = 'rgba(15, 23, 42, 0.35)';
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

function createMiniPmtTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 96;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#07111d';
    ctx.fillRect(0, 0, 256, 96);
    ctx.fillStyle = '#14b8a6';
    ctx.fillRect(0, 0, 8, 96);
    ctx.fillStyle = '#94a3b8';
    ctx.font = 'bold 18px ui-monospace, monospace';
    ctx.fillText('PMT DETECTOR', 20, 32);
    ctx.fillStyle = '#f8fafc';
    ctx.font = 'bold 30px ui-monospace, monospace';
    ctx.fillText('-680 V HT', 20, 72);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  return tex;
}

/**
 * Standalone lazy-loaded procedural 3D model for AAS (`Generic_aas` / `generic_aas`).
 * Wide benchtop atomic absorption spectrometer with 6-lamp HCL turret, linear burner flame
 * (simple emissive blue/amber glow — NO Bloom), dark safety shield, monochromator, and PMT.
 */
export function build(): Instrument3DAssembly {
  const root = new THREE.Group();
  root.name = 'generic_aas_procedural';
  const handles: Instrument3DPartHandle[] = [];

  const makeBodyMat = () =>
    new THREE.MeshStandardMaterial({ color: 0xe6ecf2, roughness: 0.44, metalness: 0.14 });
  const makeNavyMat = () =>
    new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.48, metalness: 0.3 });
  const makeSlateMat = () =>
    new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.52, metalness: 0.36 });
  const makeSteelMat = () =>
    new THREE.MeshStandardMaterial({ color: 0xd1dae6, roughness: 0.22, metalness: 0.88 });
  const makeBrassMat = () =>
    new THREE.MeshStandardMaterial({ color: 0xd4a44a, roughness: 0.28, metalness: 0.84 });
  const makeTealMat = () =>
    new THREE.MeshStandardMaterial({ color: 0x0d9488, roughness: 0.34, metalness: 0.24 });
  const makeAmberMat = () =>
    new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.34, metalness: 0.28 });

  const footH = 0.05;
  const baseH = 0.28;
  const upperH = 0.62;
  const W = 2.28;
  const D = 1.00;
  const deckY = footH + baseH; // 0.33
  const topY = deckY + upperH; // 0.95

  // -------------------------------------------------------
  // 1. OPTICAL FRAME & ELECTRONICS BASE (FIXED)
  // -------------------------------------------------------
  const frameGroup = new THREE.Group();
  const footGeo = new THREE.CylinderGeometry(0.068, 0.078, footH, 14);
  const footMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.9 });
  [
    [-0.98, -0.36],
    [0.98, -0.36],
    [-0.98, 0.36],
    [0.98, 0.36],
  ].forEach(([fx, fz]) => {
    const f = new THREE.Mesh(footGeo, footMat);
    f.position.set(fx, footH / 2, fz);
    frameGroup.add(f);
  });

  // Lower full-width electronics base plinth
  const basePlinth = new THREE.Mesh(new THREE.BoxGeometry(W, baseH, D), makeBodyMat());
  basePlinth.position.set(0, footH + baseH / 2, 0);

  // Dark front control fascia along lower deck
  const fascia = new THREE.Mesh(
    new THREE.BoxGeometry(W - 0.14, baseH - 0.08, 0.036),
    makeNavyMat()
  );
  fascia.position.set(0, footH + baseH / 2, D / 2 + 0.008);

  // Main OLED readout panel on lower right-front fascia
  const aasScreen = new THREE.Mesh(
    new THREE.PlaneGeometry(0.56, 0.18),
    new THREE.MeshBasicMaterial({ map: createAasDisplayTexture() })
  );
  aasScreen.position.set(0.68, footH + baseH / 2, D / 2 + 0.029);

  // Gas flow rotameter / indicator LED strip on lower left fascia
  for (let i = 0; i < 3; i++) {
    const led = new THREE.Mesh(
      new THREE.BoxGeometry(0.09, 0.022, 0.016),
      new THREE.MeshStandardMaterial({
        color: i === 2 ? 0xf59e0b : 0x14b8a6,
        emissive: i === 2 ? 0xd97706 : 0x0d9488,
        emissiveIntensity: 0.75,
        roughness: 0.3,
      })
    );
    led.position.set(-0.84 + i * 0.14, footH + baseH / 2 + 0.03, D / 2 + 0.028);
    frameGroup.add(led);
  }

  // Rear optical spine spanning behind the central open flame bay
  const rearSpine = new THREE.Mesh(
    new THREE.BoxGeometry(W, upperH, 0.30),
    makeBodyMat()
  );
  rearSpine.position.set(0, deckY + upperH / 2, -D / 2 + 0.15);

  // Left tower base cradle for HCL turret
  const leftTower = new THREE.Mesh(
    new THREE.BoxGeometry(0.64, upperH - 0.08, D - 0.30),
    makeBodyMat()
  );
  leftTower.position.set(-W / 2 + 0.32, deckY + (upperH - 0.08) / 2, 0.15);

  // Right optical bench base cradle for monochromator & PMT
  const rightTower = new THREE.Mesh(
    new THREE.BoxGeometry(0.76, upperH - 0.08, D - 0.30),
    makeBodyMat()
  );
  rightTower.position.set(W / 2 - 0.38, deckY + (upperH - 0.08) / 2, 0.15);

  // Dark matte thermal back-wall inside central flame bay
  const bayBack = new THREE.Mesh(
    new THREE.BoxGeometry(0.88, upperH - 0.04, 0.06),
    new THREE.MeshStandardMaterial({ color: 0x0b1220, roughness: 0.85, metalness: 0.22 })
  );
  bayBack.position.set(-0.06, deckY + upperH / 2, -0.18);

  // Top fume deflector hood lip spanning above the open flame bay
  const fumeHood = new THREE.Mesh(
    new THREE.BoxGeometry(0.92, 0.085, 0.62),
    makeSlateMat()
  );
  fumeHood.position.set(-0.06, topY - 0.02, 0.08);
  const exhaustPort = new THREE.Mesh(
    new THREE.CylinderGeometry(0.11, 0.13, 0.14, 16),
    makeNavyMat()
  );
  exhaustPort.position.set(-0.06, topY + 0.09, -0.08);

  // Optical light-beam axis pass-through collars framing left & right of flame bay
  const collarGeo = new THREE.CylinderGeometry(0.056, 0.056, 0.06, 14);
  collarGeo.rotateZ(Math.PI / 2);
  const collarL = new THREE.Mesh(collarGeo, makeSteelMat());
  collarL.position.set(-0.48, deckY + 0.38, 0.08);
  const collarR = new THREE.Mesh(collarGeo, makeSteelMat());
  collarR.position.set(0.36, deckY + 0.38, 0.08);

  // Teal accent bands on outer sides
  const sideTrimGeo = new THREE.BoxGeometry(0.022, baseH + upperH - 0.12, D - 0.12);
  const trimL = new THREE.Mesh(sideTrimGeo, makeTealMat());
  trimL.position.set(-W / 2 - 0.008, footH + (baseH + upperH - 0.08) / 2, 0);
  const trimR = new THREE.Mesh(sideTrimGeo, makeTealMat());
  trimR.position.set(W / 2 + 0.008, footH + (baseH + upperH - 0.08) / 2, 0);

  frameGroup.add(
    basePlinth,
    fascia,
    aasScreen,
    rearSpine,
    leftTower,
    rightTower,
    bayBack,
    fumeHood,
    exhaustPort,
    collarL,
    collarR,
    trimL,
    trimR
  );
  registerInstrumentPart(root, frameGroup, partsMeta.aas_optical_frame, handles);

  // -------------------------------------------------------
  // 2. HOLLOW CATHODE LAMP TURRET (-X, +Y) — 6 lamps
  // -------------------------------------------------------
  const hclGroup = new THREE.Group();
  const turX = -0.82;
  const turY = deckY + 0.42;
  const turZ = 0.06;

  // Protective dark turret bezel housing sitting cleanly over left tower
  const turretCover = new THREE.Mesh(
    new THREE.BoxGeometry(0.56, 0.30, 0.60),
    makeNavyMat()
  );
  turretCover.position.set(turX, deckY + 0.56, turZ);

  // Horizontal rotating turret drum oriented toward optical axis (+X)
  const turretHub = new THREE.Mesh(
    new THREE.CylinderGeometry(0.20, 0.20, 0.12, 20),
    makeSlateMat()
  );
  turretHub.rotation.z = Math.PI / 2;
  turretHub.position.set(turX + 0.08, turY, turZ);

  // 6 cylindrical Hollow Cathode Lamps arranged cleanly in a ring
  const lampGlassMat = new THREE.MeshPhysicalMaterial({
    color: 0xe2e8f0,
    transparent: true,
    opacity: 0.64,
    roughness: 0.1,
    depthWrite: false,
  });
  const activeGlowMat = new THREE.MeshStandardMaterial({
    color: 0xfde68a,
    emissive: 0xf59e0b,
    emissiveIntensity: 0.85,
    roughness: 0.2,
  });
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    const ly = turY + Math.sin(a) * 0.125;
    const lz = turZ + Math.cos(a) * 0.125;
    const socket = new THREE.Mesh(
      new THREE.CylinderGeometry(0.036, 0.036, 0.09, 12),
      makeNavyMat()
    );
    socket.rotation.z = Math.PI / 2;
    socket.position.set(turX - 0.08, ly, lz);

    const bulb = new THREE.Mesh(
      new THREE.CylinderGeometry(0.028, 0.028, 0.22, 12),
      lampGlassMat
    );
    bulb.rotation.z = Math.PI / 2;
    bulb.position.set(turX + 0.07, ly, lz);

    const collar = new THREE.Mesh(
      new THREE.CylinderGeometry(0.031, 0.031, 0.022, 12),
      i === 0 ? activeGlowMat : makeBrassMat()
    );
    collar.rotation.z = Math.PI / 2;
    collar.position.set(turX + 0.18, ly, lz);

    hclGroup.add(socket, bulb, collar);
  }

  hclGroup.add(turretCover, turretHub);
  registerInstrumentPart(root, hclGroup, partsMeta.aas_hcl_turret, handles);

  // -------------------------------------------------------
  // 3. BURNER HEAD, SPRAY CHAMBER & NEBULIZER (+Z, +Y)
  // -------------------------------------------------------
  const burnerGroup = new THREE.Group();
  const bx = -0.06;
  const bz = 0.08;

  // Black inert PTFE spray chamber mounted inside lower flame bay
  const chamber = new THREE.Mesh(
    new THREE.CylinderGeometry(0.09, 0.09, 0.28, 16),
    new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.62, metalness: 0.18 })
  );
  chamber.rotation.z = Math.PI / 2;
  chamber.position.set(bx - 0.06, deckY + 0.14, bz);

  // Stainless steel concentric nebulizer protruding out the left/front face of spray chamber
  const nebulizer = new THREE.Mesh(
    new THREE.CylinderGeometry(0.024, 0.028, 0.14, 12),
    makeSteelMat()
  );
  nebulizer.rotation.z = Math.PI / 2;
  nebulizer.position.set(bx - 0.26, deckY + 0.14, bz);

  // Capillary liquid uptake tube curving out toward front sample edge
  const uptakeCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(bx - 0.32, deckY + 0.14, bz),
    new THREE.Vector3(bx - 0.36, deckY + 0.10, bz + 0.22),
    new THREE.Vector3(bx - 0.34, deckY - 0.02, bz + 0.36),
  ]);
  const uptakeTube = new THREE.Mesh(
    new THREE.TubeGeometry(uptakeCurve, 12, 0.008, 6, false),
    makeTealMat()
  );

  // Brass gas inlet fittings (Air & Acetylene)
  const gasFit = new THREE.Mesh(
    new THREE.CylinderGeometry(0.018, 0.018, 0.08, 8),
    makeBrassMat()
  );
  gasFit.position.set(bx - 0.14, deckY + 0.04, bz - 0.08);

  // Vertical mixing throat & wide linear 10 cm Titanium/Steel Burner Head
  const throat = new THREE.Mesh(
    new THREE.CylinderGeometry(0.042, 0.056, 0.14, 12),
    makeSlateMat()
  );
  throat.position.set(bx, deckY + 0.25, bz);
  const burnerHead = new THREE.Mesh(
    new THREE.BoxGeometry(0.36, 0.058, 0.088),
    makeSteelMat()
  );
  burnerHead.position.set(bx, deckY + 0.33, bz);
  const burnerSlot = new THREE.Mesh(
    new THREE.BoxGeometry(0.30, 0.014, 0.016),
    makeNavyMat()
  );
  burnerSlot.position.set(bx, deckY + 0.362, bz);

  // Lightweight laminar AAS flame (emissive cyan-blue inner sheet + soft amber outer tip, NO Bloom)
  const flameInner = new THREE.Mesh(
    new THREE.BoxGeometry(0.28, 0.068, 0.022),
    new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      emissive: 0x0ea5e9,
      emissiveIntensity: 0.95,
      transparent: true,
      opacity: 0.85,
      roughness: 0.2,
    })
  );
  flameInner.position.set(bx, deckY + 0.398, bz);

  const flameOuter = new THREE.Mesh(
    new THREE.BoxGeometry(0.26, 0.11, 0.044),
    new THREE.MeshStandardMaterial({
      color: 0xf59e0b,
      emissive: 0xd97706,
      emissiveIntensity: 0.72,
      transparent: true,
      opacity: 0.45,
      roughness: 0.25,
      depthWrite: false,
    })
  );
  flameOuter.position.set(bx, deckY + 0.45, bz);

  burnerGroup.add(
    chamber,
    nebulizer,
    uptakeTube,
    gasFit,
    throat,
    burnerHead,
    burnerSlot,
    flameInner,
    flameOuter
  );
  registerInstrumentPart(root, burnerGroup, partsMeta.aas_burner_spray, handles);

  // -------------------------------------------------------
  // 4. FLAME SAFETY SHIELD (+Z, further forward than burner)
  // -------------------------------------------------------
  const shieldGroup = new THREE.Group();
  const sz = D / 2 - 0.04;
  const shieldW = 0.82;
  const shieldH = 0.44;
  const shieldPane = new THREE.Mesh(
    new THREE.BoxGeometry(shieldW, shieldH, 0.026),
    new THREE.MeshPhysicalMaterial({
      color: 0x0f172a,
      transparent: true,
      opacity: 0.42,
      roughness: 0.08,
      depthWrite: false,
    })
  );
  shieldPane.position.set(bx, deckY + 0.27, sz);

  // Frame rails & amber interlock handle
  const topRail = new THREE.Mesh(
    new THREE.BoxGeometry(shieldW + 0.04, 0.036, 0.042),
    makeNavyMat()
  );
  topRail.position.set(bx, deckY + 0.27 + shieldH / 2, sz);
  const botRail = new THREE.Mesh(
    new THREE.BoxGeometry(shieldW + 0.04, 0.036, 0.042),
    makeNavyMat()
  );
  botRail.position.set(bx, deckY + 0.27 - shieldH / 2, sz);
  const sideRailGeo = new THREE.BoxGeometry(0.036, shieldH, 0.042);
  const sideL = new THREE.Mesh(sideRailGeo, makeSteelMat());
  sideL.position.set(bx - shieldW / 2 - 0.005, deckY + 0.27, sz);
  const sideR = new THREE.Mesh(sideRailGeo, makeSteelMat());
  sideR.position.set(bx + shieldW / 2 + 0.005, deckY + 0.27, sz);

  const shieldLatch = new THREE.Mesh(
    new THREE.BoxGeometry(0.18, 0.028, 0.052),
    makeAmberMat()
  );
  shieldLatch.position.set(bx, deckY + 0.06, sz + 0.024);

  shieldGroup.add(shieldPane, topRail, botRail, sideL, sideR, shieldLatch);
  registerInstrumentPart(root, shieldGroup, partsMeta.aas_safety_shield, handles);

  // -------------------------------------------------------
  // 5. MONOCHROMATOR & DIFFRACTION GRATING (+X, +Y)
  // -------------------------------------------------------
  const monoGroup = new THREE.Group();
  const mx = 0.72;
  const mz = -0.06;

  // Sealed dark Czerny-Turner optical bench cover
  const monoBox = new THREE.Mesh(
    new THREE.BoxGeometry(0.64, 0.28, 0.56),
    makeNavyMat()
  );
  monoBox.position.set(mx, deckY + 0.62, mz);

  // Internal grating plate with iridescent spectral texture
  const gratingPlate = new THREE.Mesh(
    new THREE.BoxGeometry(0.18, 0.16, 0.022),
    new THREE.MeshStandardMaterial({
      map: createGratingTexture(),
      roughness: 0.16,
      metalness: 0.78,
    })
  );
  gratingPlate.position.set(mx + 0.08, deckY + 0.42, mz - 0.06);
  gratingPlate.rotation.y = -0.52;

  // Pair of concave steel mirrors flanking grating
  const mirrorMat = new THREE.MeshStandardMaterial({
    color: 0xe2e8f0,
    roughness: 0.1,
    metalness: 0.94,
  });
  const m1 = new THREE.Mesh(new THREE.CylinderGeometry(0.068, 0.068, 0.024, 18), mirrorMat);
  m1.rotation.z = Math.PI / 2;
  m1.position.set(mx - 0.16, deckY + 0.42, mz + 0.08);
  const m2 = new THREE.Mesh(new THREE.CylinderGeometry(0.068, 0.068, 0.024, 18), mirrorMat);
  m2.rotation.x = Math.PI / 2;
  m2.position.set(mx + 0.18, deckY + 0.42, mz + 0.16);

  // Entrance slit block facing flame bay
  const slitBlock = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.14, 0.09), makeSlateMat());
  slitBlock.position.set(mx - 0.30, deckY + 0.39, 0.08);

  monoGroup.add(monoBox, gratingPlate, m1, m2, slitBlock);
  registerInstrumentPart(root, monoGroup, partsMeta.aas_monochromator, handles);

  // -------------------------------------------------------
  // 6. PMT DETECTOR (+X, +Z)
  // -------------------------------------------------------
  const pmtGroup = new THREE.Group();
  const px = 0.80;
  const py = deckY + 0.28;
  const pz = 0.26;

  const pmtBlock = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.24, 0.26), makeSlateMat());
  pmtBlock.position.set(px, py, pz);

  const pmtCyl = new THREE.Mesh(
    new THREE.CylinderGeometry(0.072, 0.076, 0.24, 18),
    makeSteelMat()
  );
  pmtCyl.rotation.z = Math.PI / 2;
  pmtCyl.position.set(px + 0.14, py, pz + 0.02);

  const pmtCollar = new THREE.Mesh(
    new THREE.CylinderGeometry(0.082, 0.082, 0.036, 18),
    makeTealMat()
  );
  pmtCollar.rotation.z = Math.PI / 2;
  pmtCollar.position.set(px + 0.22, py, pz + 0.02);

  const pmtBadge = new THREE.Mesh(
    new THREE.PlaneGeometry(0.24, 0.09),
    new THREE.MeshBasicMaterial({ map: createMiniPmtTexture() })
  );
  pmtBadge.position.set(px, py + 0.02, pz + 0.133);

  // Coaxial BNC output connector stub
  const bnc = new THREE.Mesh(
    new THREE.CylinderGeometry(0.016, 0.016, 0.06, 10),
    makeBrassMat()
  );
  bnc.rotation.z = Math.PI / 2;
  bnc.position.set(px + 0.28, py, pz + 0.02);

  pmtGroup.add(pmtBlock, pmtCyl, pmtCollar, pmtBadge, bnc);
  registerInstrumentPart(root, pmtGroup, partsMeta.aas_pmt_detector, handles);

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
