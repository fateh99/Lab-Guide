import * as THREE from 'three';
import type {
  Instrument3DAssembly,
  Instrument3DCameraPreset,
  Instrument3DPartHandle,
  Instrument3DPartMetadata,
} from '../../types/instrument3DModel';
import { countObjectTriangles, registerInstrumentPart } from '../instrument3DGlbLoader';

export const partsMeta: Record<string, Instrument3DPartMetadata> = {
  pol_optical_bench: {
    id: 'pol_optical_bench',
    nameAr: 'الهيكل البصري الأفقي والقاعدة',
    nameEn: 'Optical Bench Housing & Base',
    roleAr:
      'قاعدة بصرية أفقية صلبة تحافظ على المحاذاة المحورية بين مصدر الضوء 589 nm وحجرة العينات ووحدة المحلل الدوار دون انحراف حراري أو اهتزازي.',
    roleEn:
      'Rigid horizontal optical bench chassis maintaining collinear alignment across the 589 nm light source, sample trough, and rotating analyzer.',
    specsAr: 'محور بصري مستقر • حجرة عينات مبطّنة • قواعد تثبيت مطاطية',
    specsEn: 'Rigid Optical Axis • Recessed Sample Trough • Isolation Feet',
    accentHex: '#1E293B',
    explodeOffset: [0, 0, 0],
  },
  pol_chamber_lid: {
    id: 'pol_chamber_lid',
    nameAr: 'غطاء حجرة العينات المفصلي العازل للضوء',
    nameEn: 'Light-Tight Sample Chamber Lid',
    roleAr:
      'غطاء علوي مفصلي داكن يحجب الضوء المحيط بالكامل أثناء القياس، ويُرفع لإدخال أنبوب العينة وتبديله بسهولة.',
    roleEn:
      'Dark hinged cover sealing the sample compartment against ambient light during optical rotation readings, hinged open for easy tube loading.',
    specsAr: 'عزل ضوئي كامل • مفصلة خلفية ناعمة • مقبض أمامي',
    specsEn: 'Light-Tight Seal • Rear Hinged Cover • Front Lift Lip',
    accentHex: '#334155',
    explodeOffset: [0, 0.22, 0.08],
  },
  pol_sample_tube: {
    id: 'pol_sample_tube',
    nameAr: 'أنبوب العينة الزجاجي ذو نافذتي الكوارتز',
    nameEn: 'Glass Sample Tube & Quartz End-Caps',
    roleAr:
      'أنبوب بولاريميتر أسطواني بطول 100 mm من الزجاج البصري المزوّد بنافذتي كوارتز مستويتين وحلقات إحكام معدنية لمرور الضوء المستقطب دون إجهاد بصري.',
    roleEn:
      'Standard 100 mm optical glass polarimeter tube fitted with stress-free quartz end-windows and threaded stainless locking caps.',
    specsAr: 'طول مسار 100 mm • نوافذ كوارتز • نهاية معدنية محكمة',
    specsEn: '100 mm Path Length • Quartz End-Windows • Metal End-Caps',
    accentHex: '#38BDF8',
    explodeOffset: [0, 0.06, 0.26],
  },
  pol_source_polarizer: {
    id: 'pol_source_polarizer',
    nameAr: 'مصدر الضوء 589 nm ومنشور الاستقطاب الأولي',
    nameEn: 'Sodium/LED 589 nm Source & Polarizer Prism',
    roleAr:
      'مصباح LED/صوديوم أحادي الطول الموجي (خط D عند 589 nm) مع مرشّح تداخل ومنشور غلان-تايلور لتوليد حزمة ضوئية مستقطبة خطياً.',
    roleEn:
      'Monochromatic 589 nm Na-D LED/lamp assembly with interference filter and Glan-Taylor polarizer prism producing a collimated polarized beam.',
    specsAr: 'طول موجي 589 nm (D-Line) • منشور استقطاب • تبريد خلفي',
    specsEn: '589 nm Na D-Line • Interference Filter • Polarizer Prism',
    accentHex: '#F59E0B',
    explodeOffset: [-0.20, 0.14, 0],
  },
  pol_analyzer_detector: {
    id: 'pol_analyzer_detector',
    nameAr: 'وحدة المحلل الدوار وحلقة فاراداي والكاشف الضوئي',
    nameEn: 'Motorized Analyzer Prism & Photodetector',
    roleAr:
      'منشور محلل دوّار دقيق وملف تعديل فاراداي وكاشف ضوئي حساس يحددان زاوية دوران مستوى الاستقطاب بدقة ±0.004°.',
    roleEn:
      'High-resolution motorized analyzer prism, Faraday modulator coil, and photodiode detector locking null rotation to ±0.004°.',
    specsAr: 'دقة ±0.004° • تعديل فاراداي • كاشف ضوئي عالي الحساسية',
    specsEn: '±0.004° Accuracy • Faraday Modulator • Photodiode Array',
    accentHex: '#0D9488',
    explodeOffset: [0.20, 0.14, 0],
  },
  pol_display_peltier: {
    id: 'pol_display_peltier',
    nameAr: 'شاشة العرض الرقمية ووحدة القياس الحراري Peltier',
    nameEn: 'Touchscreen & Peltier Temp Display',
    roleAr:
      'شاشة لمس أمامية مائلة تعرض زاوية الدوران البصري (°) والدوران النوعي [α]D²⁰ وحرارة التثبيت الحراري Peltier عند 20.0 °C.',
    roleEn:
      'Sloped front touchscreen reporting optical rotation (°), specific rotation [α]D²⁰, and Peltier temperature control at 20.0 °C.',
    specsAr: '° / [α]D²⁰ / 20.0 °C • تحكم Peltier • USP <781>',
    specsEn: '° / [α]D²⁰ / 20.0 °C • Peltier Control • USP <781>',
    accentHex: '#0284C7',
    explodeOffset: [0.10, 0.04, 0.24],
  },
};

export const cameraPreset: Instrument3DCameraPreset = {
  viewDirection: [1.75, 0.96, 3.15],
  fovDeg: 36,
  targetHeightFill: 0.60,
  usableHeightMarginFactor: 0.94,
  targetWidthFill: 0.88,
};

function createPolarimeterScreenTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 200;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#07131e';
    ctx.fillRect(0, 0, 512, 200);

    ctx.strokeStyle = '#0d9488';
    ctx.lineWidth = 5;
    ctx.strokeRect(8, 8, 496, 184);

    ctx.fillStyle = '#0d9488';
    ctx.fillRect(18, 18, 476, 32);
    ctx.fillStyle = '#f8fafc';
    ctx.font = 'bold 16px ui-monospace, monospace';
    ctx.fillText('DIGITAL POLARIMETER  •  USP <781>  •  589 nm', 28, 39);

    ctx.fillStyle = '#38bdf8';
    ctx.font = 'bold 48px ui-monospace, monospace';
    ctx.fillText('+52.70°', 28, 108);

    ctx.fillStyle = '#fbbf24';
    ctx.font = 'bold 34px ui-monospace, monospace';
    ctx.fillText('[α]D²⁰ +66.5', 262, 106);

    ctx.fillStyle = '#1e293b';
    ctx.fillRect(28, 128, 456, 48);
    ctx.fillStyle = '#34d399';
    ctx.font = 'bold 24px ui-monospace, monospace';
    ctx.fillText('PELTIER: 20.0 °C    ● LOCKED', 44, 160);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  return tex;
}

export function build(): Instrument3DAssembly {
  const root = new THREE.Group();
  root.name = 'generic_polarimeter_procedural';
  const handles: Instrument3DPartHandle[] = [];

  const bodyWhite = new THREE.MeshStandardMaterial({ color: 0xe6edf4, roughness: 0.30, metalness: 0.24 });
  const navyMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.42, metalness: 0.34 });
  const darkLidMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.46, metalness: 0.30 });
  const slateMat = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.48, metalness: 0.38 });
  const steelMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.18, metalness: 0.90 });
  const tealMat = new THREE.MeshStandardMaterial({ color: 0x0d9488, roughness: 0.28, metalness: 0.22 });
  const cyanMat = new THREE.MeshStandardMaterial({ color: 0x06b6d4, roughness: 0.28, metalness: 0.22 });
  const amberMat = new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.28, metalness: 0.20 });
  const rubberMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.90 });

  const tubeGlassMat = new THREE.MeshStandardMaterial({
    color: 0xdbeafe,
    transparent: true,
    opacity: 0.44,
    roughness: 0.08,
    depthWrite: false,
    side: THREE.DoubleSide,
  });
  const sampleFluidMat = new THREE.MeshStandardMaterial({
    color: 0x38bdf8,
    transparent: true,
    opacity: 0.32,
    roughness: 0.12,
    depthWrite: false,
  });
  const beamMat = new THREE.MeshBasicMaterial({
    color: 0xfbbf24,
    transparent: true,
    opacity: 0.45,
    depthWrite: false,
  });

  const footH = 0.036;
  const baseH = 0.13;
  const deckY = footH + baseH; // 0.166

  // 1. OPTICAL BENCH HOUSING & BASE (FIXED)
  const benchGroup = new THREE.Group();
  [
    [-0.44, -0.17],
    [0.44, -0.17],
    [-0.44, 0.17],
    [0.44, 0.17],
  ].forEach(([fx, fz]) => {
    const f = new THREE.Mesh(new THREE.CylinderGeometry(0.038, 0.046, footH, 14), rubberMat);
    f.position.set(fx, footH / 2, fz);
    benchGroup.add(f);
  });

  // Main wide low-profile optical chassis
  const baseLower = new THREE.Mesh(new THREE.BoxGeometry(1.04, baseH, 0.44), navyMat);
  baseLower.position.set(0, footH + baseH / 2, 0);
  const deckSlab = new THREE.Mesh(new THREE.BoxGeometry(1.02, 0.026, 0.42), bodyWhite);
  deckSlab.position.set(0, deckY + 0.008, 0);
  const tealAccent = new THREE.Mesh(new THREE.BoxGeometry(1.05, 0.018, 0.448), tealMat);
  tealAccent.position.set(0, footH + 0.032, 0);

  // Recessed central sample trough walls
  const troughFloor = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.022, 0.24), slateMat);
  troughFloor.position.set(0, deckY + 0.024, -0.02);
  const backWall = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.11, 0.028), navyMat);
  backWall.position.set(0, deckY + 0.08, -0.13);
  const frontLip = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.045, 0.022), navyMat);
  frontLip.position.set(0, deckY + 0.048, 0.09);

  // Two V-cradle supports for the glass sample tube
  [-0.13, 0.13].forEach((cx) => {
    const cradle = new THREE.Mesh(new THREE.BoxGeometry(0.028, 0.068, 0.10), steelMat);
    cradle.position.set(cx, deckY + 0.068, -0.02);
    benchGroup.add(cradle);
  });

  // Side fixed tower shells anchoring left/right optics bays
  const leftBay = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.18, 0.36), bodyWhite);
  leftBay.position.set(-0.37, deckY + 0.105, -0.02);
  const rightBay = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.18, 0.36), bodyWhite);
  rightBay.position.set(0.37, deckY + 0.105, -0.02);

  benchGroup.add(baseLower, deckSlab, tealAccent, troughFloor, backWall, frontLip, leftBay, rightBay);
  registerInstrumentPart(root, benchGroup, partsMeta.pol_optical_bench, handles);

  // 2. LIGHT-TIGHT SAMPLE CHAMBER LID (+Y, +Z) — hinged slightly open to showcase sample tube
  const lidGroup = new THREE.Group();
  const hingePivot = new THREE.Group();
  hingePivot.position.set(0, deckY + 0.185, -0.14);
  hingePivot.rotation.x = -0.52; // tilted slightly open (~30°)

  const lidShell = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.044, 0.25), darkLidMat);
  lidShell.position.set(0, 0.02, 0.125);
  const lidTopBand = new THREE.Mesh(new THREE.BoxGeometry(0.456, 0.014, 0.032), tealMat);
  lidTopBand.position.set(0, 0.044, 0.215);
  const lidHandle = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.018, 0.028), steelMat);
  lidHandle.position.set(0, 0.042, 0.245);
  // Subtle recessed top window recess stripe
  const lidRidge = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.012, 0.12), slateMat);
  lidRidge.position.set(0, 0.046, 0.10);

  hingePivot.add(lidShell, lidTopBand, lidHandle, lidRidge);
  lidGroup.add(hingePivot);
  registerInstrumentPart(root, lidGroup, partsMeta.pol_chamber_lid, handles);

  // 3. GLASS SAMPLE TUBE & QUARTZ END-CAPS (+Z)
  const tubeGroup = new THREE.Group();
  const tubeY = deckY + 0.125;
  const tubeZ = -0.02;

  const tubeGlass = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.032, 0.36, 20), tubeGlassMat);
  tubeGlass.rotation.z = Math.PI / 2;
  tubeGlass.position.set(0, tubeY, tubeZ);

  const tubeLiquid = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.024, 0.32, 16), sampleFluidMat);
  tubeLiquid.rotation.z = Math.PI / 2;
  tubeLiquid.position.set(0, tubeY, tubeZ);

  // Metal threaded end-caps & quartz optical windows
  [-0.185, 0.185].forEach((ex) => {
    const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.042, 0.042, 0.038, 18), steelMat);
    cap.rotation.z = Math.PI / 2;
    cap.position.set(ex, tubeY, tubeZ);
    const oRing = new THREE.Mesh(new THREE.TorusGeometry(0.038, 0.005, 8, 18), rubberMat);
    oRing.rotation.y = Math.PI / 2;
    oRing.position.set(ex * 0.90, tubeY, tubeZ);
    tubeGroup.add(cap, oRing);
  });

  // Subtle center expansion bubble chamber
  const bubbleDome = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.020, 0.032, 12), tubeGlassMat);
  bubbleDome.position.set(0, tubeY + 0.038, tubeZ);

  // Subtle 589 nm amber light beam passing through optical axis
  const beam = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, 0.42, 8), beamMat);
  beam.rotation.z = Math.PI / 2;
  beam.position.set(0, tubeY, tubeZ);

  tubeGroup.add(tubeGlass, tubeLiquid, bubbleDome, beam);
  registerInstrumentPart(root, tubeGroup, partsMeta.pol_sample_tube, handles);

  // 4. SODIUM/LED 589 nm SOURCE & POLARIZER PRISM (-X, +Y)
  const srcGroup = new THREE.Group();
  const srcHood = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.11, 0.30), navyMat);
  srcHood.position.set(-0.37, deckY + 0.245, -0.02);
  const lampDrum = new THREE.Mesh(new THREE.CylinderGeometry(0.056, 0.056, 0.10, 18), slateMat);
  lampDrum.rotation.z = Math.PI / 2;
  lampDrum.position.set(-0.38, tubeY + 0.12, -0.02);
  const amberRing = new THREE.Mesh(new THREE.TorusGeometry(0.052, 0.009, 8, 18), amberMat);
  amberRing.rotation.y = Math.PI / 2;
  amberRing.position.set(-0.26, tubeY + 0.04, -0.02);
  // Polarizer aperture barrel protruding into sample bay
  const polBarrel = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.038, 0.06, 16), steelMat);
  polBarrel.rotation.z = Math.PI / 2;
  polBarrel.position.set(-0.23, tubeY, -0.02);
  // Heat sink fins on top of lamp housing
  for (let i = 0; i < 4; i++) {
    const fin = new THREE.Mesh(new THREE.BoxGeometry(0.012, 0.026, 0.22), slateMat);
    fin.position.set(-0.44 + i * 0.036, deckY + 0.312, -0.02);
    srcGroup.add(fin);
  }
  srcGroup.add(srcHood, lampDrum, amberRing, polBarrel);
  registerInstrumentPart(root, srcGroup, partsMeta.pol_source_polarizer, handles);

  // 5. MOTORIZED ANALYZER PRISM & PHOTODETECTOR (+X, +Y)
  const anaGroup = new THREE.Group();
  const anaHood = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.11, 0.30), navyMat);
  anaHood.position.set(0.37, deckY + 0.245, -0.02);
  const anaCap = new THREE.Mesh(new THREE.BoxGeometry(0.248, 0.018, 0.308), tealMat);
  anaCap.position.set(0.37, deckY + 0.308, -0.02);
  // Rotating analyzer drum + Faraday coil ring
  const anaBarrel = new THREE.Mesh(new THREE.CylinderGeometry(0.040, 0.040, 0.07, 18), steelMat);
  anaBarrel.rotation.z = Math.PI / 2;
  anaBarrel.position.set(0.23, tubeY, -0.02);
  const faradayCoil = new THREE.Mesh(new THREE.TorusGeometry(0.048, 0.011, 8, 18), cyanMat);
  faradayCoil.rotation.y = Math.PI / 2;
  faradayCoil.position.set(0.26, tubeY + 0.04, -0.02);
  // Photodetector housing block
  const detModule = new THREE.Mesh(new THREE.CylinderGeometry(0.044, 0.044, 0.10, 16), slateMat);
  detModule.rotation.z = Math.PI / 2;
  detModule.position.set(0.38, deckY + 0.245, -0.02);

  anaGroup.add(anaHood, anaCap, anaBarrel, faradayCoil, detModule);
  registerInstrumentPart(root, anaGroup, partsMeta.pol_analyzer_detector, handles);

  // 6. TOUCHSCREEN & PELTIER TEMP DISPLAY (+X, +Z)
  const uiGroup = new THREE.Group();
  const scrPivot = new THREE.Group();
  scrPivot.position.set(0.0, footH + 0.088, 0.235);
  scrPivot.rotation.x = -0.30;
  const bezel = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.165, 0.032), navyMat);
  const trim = new THREE.Mesh(new THREE.BoxGeometry(0.57, 0.014, 0.038), tealMat);
  trim.position.set(0, -0.082, 0);
  const lcd = new THREE.Mesh(
    new THREE.PlaneGeometry(0.50, 0.132),
    new THREE.MeshBasicMaterial({ map: createPolarimeterScreenTexture() })
  );
  lcd.position.set(0, 0.004, 0.018);
  scrPivot.add(bezel, trim, lcd);
  uiGroup.add(scrPivot);
  registerInstrumentPart(root, uiGroup, partsMeta.pol_display_peltier, handles);

  root.updateMatrixWorld(true);
  const boundingBox = new THREE.Box3().setFromObject(root);
  const triangleCount = countObjectTriangles(root);

  return { root, parts: handles, source: 'procedural', triangleCount, boundingBox };
}
