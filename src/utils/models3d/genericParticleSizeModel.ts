import * as THREE from 'three';
import type {
  Instrument3DAssembly,
  Instrument3DCameraPreset,
  Instrument3DPartHandle,
  Instrument3DPartMetadata,
} from '../../types/instrument3DModel';
import { countObjectTriangles, registerInstrumentPart } from '../instrument3DGlbLoader';

export const partsMeta: Record<string, Instrument3DPartMetadata> = {
  ps_optical_bench: {
    id: 'ps_optical_bench',
    nameAr: 'الهيكل البصري الأفقي والقاعدة المضادة للاهتزاز',
    nameEn: 'Optical Bench Base & Rigid Frame',
    roleAr:
      'مقعد بصري أفقي صلب ومعزول عن الاهتزاز يحافظ على محاذاة شعاع الليزر عبر عدسة فورييه وصولاً إلى مصفوفة الكواشف الضوئية.',
    roleEn:
      'Sleek vibration-damped optical bench maintaining collinear alignment from the laser beam expander through the measurement cell to the detector array.',
    specsAr: 'هيكل أفقي معزول • محاذاة ليزرية دقيقة • شريط فيروزي ممتد',
    specsEn: 'Rigid Optical Bench • Collinear Axis • Anti-Vibration Feet',
    accentHex: '#1E293B',
    explodeOffset: [0, 0, 0],
  },
  ps_laser_source: {
    id: 'ps_laser_source',
    nameAr: 'غطاء وحدة الليزر وموسّع الشعاع',
    nameEn: 'He-Ne / Diode Laser Source & Beam Expander',
    roleAr:
      'وحدة توليد ليزر أحمر (633 nm) مع بصريات توسيع وتوازي الشعاع لإضاءة الجسيمات المعلّقة أو الجافة بشكل متجانس.',
    roleEn:
      'Coherent 633 nm He-Ne/diode laser module with spatial filter and beam expander producing a wide collimated beam across the cell.',
    specsAr: 'ليزر 633 nm • موسّع شعاع متوازٍ • ثبات ضوئي عالٍ',
    specsEn: '633 nm Red Laser • Beam Expander • Spatial Filter',
    accentHex: '#EF4444',
    explodeOffset: [-0.20, 0.14, 0],
  },
  ps_wet_dispersion: {
    id: 'ps_wet_dispersion',
    nameAr: 'وحدة التشتيت الرطب وخزان الدوران والمسبار فوق الصوتي',
    nameEn: 'Wet Dispersion Module, Stirrer & Ultrasound',
    roleAr:
      'حمام تشتيت سائل مدمج مزود بقلاّب مغناطيسي ومسبار موجات فوق صوتية لتفكيك التكتلات وتدوير المعلّق داخل خلية القياس.',
    roleEn:
      'Side liquid dispersion bath with stirring impeller, circulation pump, and ultrasonic probe deagglomerating particles before flow measurement.',
    specsAr: 'تشتيت رطب • مسبار فوق صوتي • مضخة تدوير مستمرة',
    specsEn: 'Liquid Dispersion Bath • Ultrasonic Probe • Circulator',
    accentHex: '#06B6D4',
    explodeOffset: [-0.14, 0.04, 0.22],
  },
  ps_cell_cassette: {
    id: 'ps_cell_cassette',
    nameAr: 'كاسيت خلية القياس الكوارتزية',
    nameEn: 'Removable Quartz Measurement Cell Cassette',
    roleAr:
      'كاسيت قياس قابل للتبديل السريع يضم نافذتي كوارتز مستويتين يمر عبرهما المعلّق أو تيار المسحوق الجاف أمام شعاع الليزر.',
    roleEn:
      'Quick-swap optical measurement cassette housing flat quartz windows for wet flow-through suspensions or dry powder dispersion.',
    specsAr: 'نوافذ كوارتز نقية • تبديل سريع (رطب/جاف) • ISO 13320',
    specsEn: 'Quartz Flow Cell • Quick-Swap Cassette • ISO 13320',
    accentHex: '#38BDF8',
    explodeOffset: [0, 0.18, 0.16],
  },
  ps_fourier_lens: {
    id: 'ps_fourier_lens',
    nameAr: 'عدسة فورييه البصرية',
    nameEn: 'Fourier Transform Focusing Lens',
    roleAr:
      'عدسة بصرية مركبة عالية الدقة تركّز الأشعة المحيدة بالزاوية نفسها على حلقات الكاشف بغضّ النظر عن موقع الجسيم داخل الخلية.',
    roleEn:
      'Precision Fourier transform lens mapping light scattered at identical angles onto matching concentric rings of the detector array.',
    specsAr: 'عدسة لا لونية • تحويل فورييه البصري • محاذاة دقيقة',
    specsEn: 'Achromatic Fourier Lens • Angle-to-Ring Focusing',
    accentHex: '#0D9488',
    explodeOffset: [0.04, 0.22, -0.02],
  },
  ps_detector_array: {
    id: 'ps_detector_array',
    nameAr: 'مصفوفة الكواشف الضوئية الحلقية وشاشة الحالة',
    nameEn: 'Forward/Wide-Angle Detector Array & Status Panel',
    roleAr:
      'مصفوفة حلقية متعددة الزوايا من الكواشف الضوئية لحساب التوزع الحجمي (D10 / D50 / D90) مع شاشة حالة رقمية على الواجهة.',
    roleEn:
      'Concentric multi-ring photodiode array capturing forward and wide-angle diffraction patterns paired with a D10/D50/D90 status readout.',
    specsAr: 'نطاق 0.01–3500 µm • قراءة D10/D50/D90 • ISO 13320',
    specsEn: 'Multi-Ring Array • D10/D50/D90 • Status Panel',
    accentHex: '#0284C7',
    explodeOffset: [0.18, 0.12, 0],
  },
};

export const cameraPreset: Instrument3DCameraPreset = {
  viewDirection: [1.75, 0.94, 3.15],
  fovDeg: 36,
  targetHeightFill: 0.58,
  usableHeightMarginFactor: 0.94,
  targetWidthFill: 0.88,
};

function createParticleScreenTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 192;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#07131e';
    ctx.fillRect(0, 0, 512, 192);

    ctx.strokeStyle = '#0d9488';
    ctx.lineWidth = 4;
    ctx.strokeRect(8, 8, 496, 176);

    ctx.fillStyle = '#94a3b8';
    ctx.font = 'bold 16px ui-monospace, monospace';
    ctx.fillText('LASER DIFFRACTION  •  ISO 13320', 24, 34);

    // Compact bimodal/log-normal distribution histogram
    ctx.fillStyle = '#38bdf8';
    const bars = [12, 24, 48, 72, 92, 82, 54, 34, 20, 12];
    bars.forEach((bh, i) => {
      ctx.fillRect(28 + i * 24, 146 - bh, 18, bh);
    });

    ctx.fillStyle = '#2dd4bf';
    ctx.font = 'bold 26px ui-monospace, monospace';
    ctx.fillText('D10:  8.4 µm', 286, 78);
    ctx.fillStyle = '#fbbf24';
    ctx.fillText('D50: 24.6 µm', 286, 114);
    ctx.fillStyle = '#38bdf8';
    ctx.fillText('D90: 61.2 µm', 286, 150);

    ctx.fillStyle = '#ef4444';
    ctx.font = 'bold 14px ui-monospace, monospace';
    ctx.fillText('● 633 nm LASER READY   •   OBS: 14.2%', 24, 176);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  return tex;
}

export function build(): Instrument3DAssembly {
  const root = new THREE.Group();
  root.name = 'generic_particle_size_procedural';
  const handles: Instrument3DPartHandle[] = [];

  const bodyWhite = new THREE.MeshStandardMaterial({ color: 0xeaf0f6, roughness: 0.28, metalness: 0.22 });
  const navyMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.42, metalness: 0.34 });
  const slateMat = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.46, metalness: 0.40 });
  const steelMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.18, metalness: 0.90 });
  const tealMat = new THREE.MeshStandardMaterial({ color: 0x0d9488, roughness: 0.28, metalness: 0.22 });
  const cyanMat = new THREE.MeshStandardMaterial({ color: 0x06b6d4, roughness: 0.26, metalness: 0.22 });
  const rubberMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.90 });

  // Subtle red laser accent emissive (NO Bloom)
  const laserMat = new THREE.MeshStandardMaterial({
    color: 0xef4444,
    emissive: 0xdc2626,
    emissiveIntensity: 0.85,
    roughness: 0.25,
  });
  const laserBeamMat = new THREE.MeshBasicMaterial({
    color: 0xef4444,
    transparent: true,
    opacity: 0.55,
    depthWrite: false,
  });
  const glassMat = new THREE.MeshStandardMaterial({
    color: 0xdbeafe,
    transparent: true,
    opacity: 0.38,
    roughness: 0.08,
    depthWrite: false,
    side: THREE.DoubleSide,
  });
  const fluidMat = new THREE.MeshStandardMaterial({
    color: 0x38bdf8,
    transparent: true,
    opacity: 0.42,
    roughness: 0.12,
    depthWrite: false,
  });

  const footH = 0.036;
  const baseH = 0.14;
  const deckY = footH + baseH; // 0.176
  const axisY = deckY + 0.14;
  const axisZ = -0.04;

  // 1. OPTICAL BENCH BASE & RIGID FRAME (FIXED)
  const benchGroup = new THREE.Group();
  [
    [-0.48, -0.18],
    [0.48, -0.18],
    [-0.48, 0.18],
    [0.48, 0.18],
  ].forEach(([fx, fz]) => {
    const f = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.044, footH, 14), rubberMat);
    f.position.set(fx, footH / 2, fz);
    benchGroup.add(f);
  });

  const baseBox = new THREE.Mesh(new THREE.BoxGeometry(1.12, baseH, 0.46), navyMat);
  baseBox.position.set(0, footH + baseH / 2, 0);
  const deckTop = new THREE.Mesh(new THREE.BoxGeometry(1.10, 0.026, 0.44), bodyWhite);
  deckTop.position.set(0, deckY + 0.006, 0);
  const tealStrip = new THREE.Mesh(new THREE.BoxGeometry(1.128, 0.020, 0.468), tealMat);
  tealStrip.position.set(0, footH + 0.052, 0);

  // Optical rail guide trough running horizontally
  const railBar = new THREE.Mesh(new THREE.BoxGeometry(0.98, 0.028, 0.12), slateMat);
  railBar.position.set(0, deckY + 0.028, axisZ);

  benchGroup.add(baseBox, deckTop, tealStrip, railBar);
  registerInstrumentPart(root, benchGroup, partsMeta.ps_optical_bench, handles);

  // 2. He-Ne / DIODE LASER SOURCE & BEAM EXPANDER (-X, +Y)
  const laserGroup = new THREE.Group();
  const srcShell = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.24, 0.30), bodyWhite);
  srcShell.position.set(-0.40, deckY + 0.135, axisZ);
  const srcCap = new THREE.Mesh(new THREE.BoxGeometry(0.288, 0.036, 0.308), navyMat);
  srcCap.position.set(-0.40, deckY + 0.268, axisZ);
  const laserBadge = new THREE.Mesh(new THREE.BoxGeometry(0.016, 0.045, 0.12), laserMat);
  laserBadge.position.set(-0.542, deckY + 0.16, axisZ);
  const expanderBarrel = new THREE.Mesh(new THREE.CylinderGeometry(0.040, 0.046, 0.10, 18), steelMat);
  expanderBarrel.rotation.z = Math.PI / 2;
  expanderBarrel.position.set(-0.22, axisY, axisZ);
  const beamSeg1 = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, 0.42, 8), laserBeamMat);
  beamSeg1.rotation.z = Math.PI / 2;
  beamSeg1.position.set(0.0, axisY, axisZ);

  laserGroup.add(srcShell, srcCap, laserBadge, expanderBarrel, beamSeg1);
  registerInstrumentPart(root, laserGroup, partsMeta.ps_laser_source, handles);

  // 3. WET DISPERSION MODULE, STIRRER & ULTRASOUND (-X, +Z)
  const wetGroup = new THREE.Group();
  const wetDeck = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.08, 0.24), navyMat);
  wetDeck.position.set(-0.24, footH + 0.22, 0.15);
  const wetTank = new THREE.Mesh(new THREE.CylinderGeometry(0.092, 0.088, 0.16, 20), glassMat);
  wetTank.position.set(-0.24, footH + 0.34, 0.15);
  const wetLiquid = new THREE.Mesh(new THREE.CylinderGeometry(0.082, 0.078, 0.12, 18), fluidMat);
  wetLiquid.position.set(-0.24, footH + 0.32, 0.15);
  // Ultrasonic horn & stirrer rod
  const sonicProbe = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.009, 0.18, 10), steelMat);
  sonicProbe.position.set(-0.20, footH + 0.40, 0.15);
  const stirrerKnob = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.036, 12), cyanMat);
  stirrerKnob.position.set(-0.28, footH + 0.44, 0.15);
  // Feed silicone line toward cell cassette
  const feedCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-0.18, footH + 0.32, 0.14),
    new THREE.Vector3(-0.11, footH + 0.34, 0.07),
    new THREE.Vector3(-0.07, axisY, axisZ + 0.02),
  ]);
  const feedTube = new THREE.Mesh(new THREE.TubeGeometry(feedCurve, 16, 0.008, 6, false), cyanMat);

  wetGroup.add(wetDeck, wetTank, wetLiquid, sonicProbe, stirrerKnob, feedTube);
  registerInstrumentPart(root, wetGroup, partsMeta.ps_wet_dispersion, handles);

  // 4. REMOVABLE QUARTZ MEASUREMENT CELL CASSETTE (+Y, +Z)
  const cellGroup = new THREE.Group();
  const frameOuter = new THREE.Mesh(new THREE.BoxGeometry(0.075, 0.22, 0.18), navyMat);
  frameOuter.position.set(-0.06, deckY + 0.145, axisZ);
  const cellGlass = new THREE.Mesh(new THREE.BoxGeometry(0.082, 0.14, 0.12), glassMat);
  cellGlass.position.set(-0.06, axisY, axisZ);
  const handleTab = new THREE.Mesh(new THREE.BoxGeometry(0.044, 0.024, 0.09), tealMat);
  handleTab.position.set(-0.06, deckY + 0.268, axisZ);

  cellGroup.add(frameOuter, cellGlass, handleTab);
  registerInstrumentPart(root, cellGroup, partsMeta.ps_cell_cassette, handles);

  // 5. FOURIER TRANSFORM FOCUSING LENS (+Y)
  const lensGroup = new THREE.Group();
  const lensMount = new THREE.Mesh(new THREE.CylinderGeometry(0.096, 0.096, 0.046, 24), slateMat);
  lensMount.rotation.z = Math.PI / 2;
  lensMount.position.set(0.11, axisY, axisZ);
  const lensRim = new THREE.Mesh(new THREE.TorusGeometry(0.084, 0.009, 8, 24), tealMat);
  lensRim.rotation.y = Math.PI / 2;
  lensRim.position.set(0.132, axisY, axisZ);
  const lensDisc = new THREE.Mesh(new THREE.CylinderGeometry(0.078, 0.078, 0.020, 22), glassMat);
  lensDisc.rotation.z = Math.PI / 2;
  lensDisc.position.set(0.11, axisY, axisZ);
  const lensFoot = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.06, 0.09), navyMat);
  lensFoot.position.set(0.11, deckY + 0.055, axisZ);

  lensGroup.add(lensMount, lensRim, lensDisc, lensFoot);
  registerInstrumentPart(root, lensGroup, partsMeta.ps_fourier_lens, handles);

  // 6. FORWARD/WIDE-ANGLE DETECTOR ARRAY & STATUS PANEL (+X, +Y)
  const detGroup = new THREE.Group();
  const detShell = new THREE.Mesh(new THREE.BoxGeometry(0.30, 0.24, 0.30), bodyWhite);
  detShell.position.set(0.39, deckY + 0.135, axisZ);
  const detCap = new THREE.Mesh(new THREE.BoxGeometry(0.308, 0.036, 0.308), navyMat);
  detCap.position.set(0.39, deckY + 0.268, axisZ);

  // Concentric multi-ring detector face visible on inner side
  [0.082, 0.054, 0.028].forEach((r, idx) => {
    const ring = new THREE.Mesh(new THREE.TorusGeometry(r, 0.006, 6, 22), idx === 2 ? laserMat : cyanMat);
    ring.rotation.y = Math.PI / 2;
    ring.position.set(0.236, axisY, axisZ);
    detGroup.add(ring);
  });

  // Front status LCD panel
  const scrPivot = new THREE.Group();
  scrPivot.position.set(0.22, footH + 0.088, 0.24);
  scrPivot.rotation.x = -0.26;
  const bezel = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.135, 0.026), navyMat);
  const lcd = new THREE.Mesh(
    new THREE.PlaneGeometry(0.38, 0.112),
    new THREE.MeshBasicMaterial({ map: createParticleScreenTexture() })
  );
  lcd.position.set(0, 0, 0.015);
  scrPivot.add(bezel, lcd);

  detGroup.add(detShell, detCap, scrPivot);
  registerInstrumentPart(root, detGroup, partsMeta.ps_detector_array, handles);

  root.updateMatrixWorld(true);
  const boundingBox = new THREE.Box3().setFromObject(root);
  const triangleCount = countObjectTriangles(root);

  return { root, parts: handles, source: 'procedural', triangleCount, boundingBox };
}
