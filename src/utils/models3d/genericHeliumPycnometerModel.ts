import * as THREE from 'three';
import type {
  Instrument3DAssembly,
  Instrument3DCameraPreset,
  Instrument3DPartHandle,
  Instrument3DPartMetadata,
} from '../../types/instrument3DModel';
import { countObjectTriangles, registerInstrumentPart } from '../instrument3DGlbLoader';

export const partsMeta: Record<string, Instrument3DPartMetadata> = {
  hp_main_enclosure: {
    id: 'hp_main_enclosure',
    nameAr: 'الهيكل الخارجي ومنفذ غاز الهيليوم والتفريغ',
    nameEn: 'Main Enclosure, He Inlet & Vent Fittings',
    roleAr:
      'هيكل مكتبي مدمج بزاوية علوية مائلة يضم وصلات غاز الهيليوم النقي السريعة ومنفذ التصريف والإلكترونيات الحرارية.',
    roleEn:
      'Sloped benchtop enclosure housing precision gas flow electronics, quick-disconnect helium inlet, and exhaust vent fittings.',
    specsAr: 'مدخل He عالي النقاء • عزل حراري • تصميم مدمج',
    specsEn: 'He Inlet & Vent • Insulated Frame • Compact Benchtop',
    accentHex: '#1E293B',
    explodeOffset: [0, 0, 0],
  },
  hp_chamber_cap: {
    id: 'hp_chamber_cap',
    nameAr: 'غطاء إحكام حجرة العينات المخدّش وحلقة O-Ring',
    nameEn: 'Knurled Sample Chamber Cap & Seal Ring',
    roleAr:
      'غطاء إحكام دائري مخدّش اليد (Knurled Twist-Lock) مزوّد بحلقة O-Ring سميكة لمنع أي تسرب لغاز الهيليوم أثناء دورات الضغط.',
    roleEn:
      'Heavy knurled twist-lock sample cap backed by a precision elastomeric O-ring ensuring zero-leak helium sealing at elevated pressure.',
    specsAr: 'قفل يدوي مخدّش • حشية O-Ring محكمة • ضغط 20 psi',
    specsEn: 'Knurled Twist-Lock Cap • O-Ring Seal • Zero Leak',
    accentHex: '#0D9488',
    explodeOffset: [0, 0.22, 0.14],
  },
  hp_sample_chamber: {
    id: 'hp_sample_chamber',
    nameAr: 'حجرة العينات المعدنية وكأس العينة الداخلي',
    nameEn: 'Sample Chamber & Removable Stainless Cup',
    roleAr:
      'تجويف أسطواني فولاذي مصقول ذو سعة ثابتة يحتضن كأس العينة المعدني القابل للإزالة لحساب حجم الهيكل الصلب الحقيقي بدقة.',
    roleEn:
      'Machined thick-wall stainless steel sample cavity holding a removable precision cup for skeletal volume measurement of powders and solids.',
    specsAr: 'حجرة 10/100 cm³ • كأس من الفولاذ المقاوم للصدأ قابل للإزالة • USP <699>',
    specsEn: 'Thick-Wall Sample Cavity • Removable Cup • USP <699>',
    accentHex: '#38BDF8',
    explodeOffset: [-0.20, 0.14, 0],
  },
  hp_reference_chamber: {
    id: 'hp_reference_chamber',
    nameAr: 'الحجرة المرجعية الداخلية القياسية',
    nameEn: 'Internal Calibrated Reference Chamber',
    roleAr:
      'حجرة تمدد مرجعية داخلية معايرة بدقة فائقة تُفتح عبر صمام التوسيع لتطبيق قانون بويل وحساب الكثافة الحقيقية (True Density).',
    roleEn:
      'Calibrated internal expansion/reference volume linked via a zero-dead-volume valve to apply Boyle’s law for true density computation.',
    specsAr: 'حجم مرجعي معاير • قانون الغاز المثالي • دقة ±0.03%',
    specsEn: 'Calibrated Reference Volume • Boyle’s Law • ±0.03%',
    accentHex: '#F59E0B',
    explodeOffset: [0.20, 0.14, 0],
  },
  hp_valve_manifold: {
    id: 'hp_valve_manifold',
    nameAr: 'مشعّب الصمامات الكهرومغناطيسية وحساس الضغط الدقيق',
    nameEn: 'Solenoid Valve Manifold & Pressure Transducer',
    roleAr:
      'مجموعة صمامات كهرومغناطيسية منخفضة الحجم الميت ومستشعر ضغط تفاضلي دقيق تتحكم بدورات التطهير والملء والتمدد بغاز الهيليوم.',
    roleEn:
      'Low-dead-volume solenoid valve block and precision pressure transducer orchestrating helium purge, pressurization, and expansion cycles.',
    specsAr: 'صمامات كهرومغناطيسية • حساس ضغط رقمي • أنابيب He',
    specsEn: 'Solenoid Valve Block • Pressure Transducer • He Lines',
    accentHex: '#06B6D4',
    explodeOffset: [0, 0.20, -0.06],
  },
  hp_front_lcd: {
    id: 'hp_front_lcd',
    nameAr: 'شاشة التحكم الأمامية ولوحة الأزرار',
    nameEn: 'Front LCD — g/cm³ / He Pressure',
    roleAr:
      'واجهة أمامية تعرض الكثافة الحقيقية النهائية (1.482 g/cm³) وضغط غاز الهيليوم (psi He) وعدد دورات القياس المتتالية.',
    roleEn:
      'Sloped front LCD presenting true skeletal density (1.482 g/cm³), live helium chamber pressure (psi He), and run purge status.',
    specsAr: '1.482 g/cm³ • psi He • USP <699> / ISO 12154',
    specsEn: '1.482 g/cm³ • psi He • USP <699> / ISO 12154',
    accentHex: '#0284C7',
    explodeOffset: [0, 0.04, 0.22],
  },
};

export const cameraPreset: Instrument3DCameraPreset = {
  viewDirection: [1.80, 0.98, 3.05],
  fovDeg: 36,
  targetHeightFill: 0.63,
  usableHeightMarginFactor: 0.94,
  targetWidthFill: 0.86,
};

function createPycnometerScreenTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 240;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#07131e';
    ctx.fillRect(0, 0, 512, 240);

    ctx.strokeStyle = '#0d9488';
    ctx.lineWidth = 5;
    ctx.strokeRect(8, 8, 496, 224);

    ctx.fillStyle = '#0d9488';
    ctx.fillRect(18, 18, 476, 36);
    ctx.fillStyle = '#f8fafc';
    ctx.font = 'bold 17px ui-monospace, monospace';
    ctx.fillText('HELIUM PYCNOMETER  •  USP <699>', 28, 42);

    ctx.fillStyle = '#38bdf8';
    ctx.font = 'bold 64px ui-monospace, monospace';
    ctx.fillText('1.482', 30, 128);
    ctx.fillStyle = '#2dd4bf';
    ctx.font = 'bold 34px ui-monospace, monospace';
    ctx.fillText('g/cm³', 274, 124);

    ctx.fillStyle = '#1e293b';
    ctx.fillRect(28, 152, 456, 54);
    ctx.fillStyle = '#fbbf24';
    ctx.font = 'bold 28px ui-monospace, monospace';
    ctx.fillText('He: 19.50 psi', 46, 188);
    ctx.fillStyle = '#34d399';
    ctx.font = 'bold 20px ui-monospace, monospace';
    ctx.fillText('● RUN 5/5 SD<0.001', 268, 188);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  return tex;
}

export function build(): Instrument3DAssembly {
  const root = new THREE.Group();
  root.name = 'generic_helium_pycnometer_procedural';
  const handles: Instrument3DPartHandle[] = [];

  const bodyWhite = new THREE.MeshStandardMaterial({ color: 0xeaf0f6, roughness: 0.28, metalness: 0.22 });
  const navyMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.42, metalness: 0.34 });
  const slateMat = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.46, metalness: 0.40 });
  const steelMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.16, metalness: 0.92 });
  const tealMat = new THREE.MeshStandardMaterial({ color: 0x0d9488, roughness: 0.28, metalness: 0.22 });
  const cyanMat = new THREE.MeshStandardMaterial({ color: 0x06b6d4, roughness: 0.26, metalness: 0.22 });
  const amberMat = new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.30, metalness: 0.24 });
  const brassMat = new THREE.MeshStandardMaterial({ color: 0xd4a34f, roughness: 0.26, metalness: 0.86 });
  const powderMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.86, metalness: 0.02 });
  const rubberMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.90 });

  const footH = 0.036;
  const deckY = footH + 0.28; // 0.316

  // 1. MAIN ENCLOSURE, He INLET & VENT FITTINGS (FIXED)
  const baseGroup = new THREE.Group();
  [
    [-0.31, -0.22],
    [0.31, -0.22],
    [-0.31, 0.22],
    [0.31, 0.22],
  ].forEach(([fx, fz]) => {
    const f = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.044, footH, 14), rubberMat);
    f.position.set(fx, footH / 2, fz);
    baseGroup.add(f);
  });

  const lowerNavy = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.15, 0.56), navyMat);
  lowerNavy.position.set(0, footH + 0.075, 0);
  const upperWhite = new THREE.Mesh(new THREE.BoxGeometry(0.74, 0.14, 0.54), bodyWhite);
  upperWhite.position.set(0, footH + 0.21, 0);
  const tealBelt = new THREE.Mesh(new THREE.BoxGeometry(0.77, 0.020, 0.57), tealMat);
  tealBelt.position.set(0, footH + 0.15, 0);

  // Heavy upper thick collar housing the sample well
  const wellCollar = new THREE.Mesh(new THREE.CylinderGeometry(0.165, 0.180, 0.09, 26), slateMat);
  wellCollar.position.set(-0.08, deckY + 0.035, 0.0);

  // Quick-disconnect He Inlet & Vent fittings on left/rear side
  [-0.08, 0.04].forEach((fz, idx) => {
    const fit = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.022, 0.06, 12), brassMat);
    fit.rotation.z = Math.PI / 2;
    fit.position.set(-0.40, footH + 0.12, fz);
    const ring = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.024, 0.018, 12), idx === 0 ? tealMat : slateMat);
    ring.rotation.z = Math.PI / 2;
    ring.position.set(-0.425, footH + 0.12, fz);
    baseGroup.add(fit, ring);
  });

  baseGroup.add(lowerNavy, upperWhite, tealBelt, wellCollar);
  registerInstrumentPart(root, baseGroup, partsMeta.hp_main_enclosure, handles);

  // 2. KNURLED SAMPLE CHAMBER CAP & SEAL RING (+Y, +Z)
  const capGroup = new THREE.Group();
  const capY = deckY + 0.11;
  // Thick black O-ring seal visible under cap
  const oRing = new THREE.Mesh(new THREE.TorusGeometry(0.118, 0.012, 10, 26), rubberMat);
  oRing.rotation.x = Math.PI / 2;
  oRing.position.set(-0.08, capY - 0.012, 0.0);
  // Machined knurled twist-lock cap
  const capDrum = new THREE.Mesh(new THREE.CylinderGeometry(0.132, 0.132, 0.056, 26), steelMat);
  capDrum.position.set(-0.08, capY + 0.024, 0.0);
  const capCrown = new THREE.Mesh(new THREE.CylinderGeometry(0.105, 0.125, 0.018, 24), navyMat);
  capCrown.position.set(-0.08, capY + 0.058, 0.0);
  const gripBar = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.022, 0.038), tealMat);
  gripBar.position.set(-0.08, capY + 0.068, 0.0);
  // Knurled grip ribs around perimeter
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    const rib = new THREE.Mesh(new THREE.BoxGeometry(0.012, 0.048, 0.012), slateMat);
    rib.position.set(-0.08 + Math.cos(a) * 0.133, capY + 0.024, Math.sin(a) * 0.133);
    rib.rotation.y = -a;
    capGroup.add(rib);
  }

  capGroup.add(oRing, capDrum, capCrown, gripBar);
  registerInstrumentPart(root, capGroup, partsMeta.hp_chamber_cap, handles);

  // 3. SAMPLE CHAMBER & REMOVABLE STAINLESS CUP (-X, +Y)
  const sampleGroup = new THREE.Group();
  const sCavity = new THREE.Mesh(new THREE.CylinderGeometry(0.112, 0.112, 0.18, 24), steelMat);
  sCavity.position.set(-0.08, deckY - 0.02, 0.0);
  const cupOuter = new THREE.Mesh(new THREE.CylinderGeometry(0.088, 0.084, 0.12, 22), steelMat);
  cupOuter.position.set(-0.08, deckY + 0.01, 0.0);
  const powder = new THREE.Mesh(new THREE.CylinderGeometry(0.078, 0.076, 0.068, 20), powderMat);
  powder.position.set(-0.08, deckY + 0.04, 0.0);
  const cupLip = new THREE.Mesh(new THREE.TorusGeometry(0.088, 0.008, 8, 22), cyanMat);
  cupLip.rotation.x = Math.PI / 2;
  cupLip.position.set(-0.08, deckY + 0.072, 0.0);

  sampleGroup.add(sCavity, cupOuter, powder, cupLip);
  registerInstrumentPart(root, sampleGroup, partsMeta.hp_sample_chamber, handles);

  // 4. INTERNAL CALIBRATED REFERENCE CHAMBER (+X, +Y)
  const refGroup = new THREE.Group();
  const refCyl = new THREE.Mesh(new THREE.CylinderGeometry(0.082, 0.082, 0.17, 22), brassMat);
  refCyl.position.set(0.20, deckY - 0.02, -0.02);
  const refCap = new THREE.Mesh(new THREE.CylinderGeometry(0.086, 0.086, 0.024, 22), amberMat);
  refCap.position.set(0.20, deckY + 0.074, -0.02);
  const refFlange = new THREE.Mesh(new THREE.TorusGeometry(0.085, 0.009, 8, 22), slateMat);
  refFlange.rotation.x = Math.PI / 2;
  refFlange.position.set(0.20, deckY - 0.09, -0.02);

  refGroup.add(refCyl, refCap, refFlange);
  registerInstrumentPart(root, refGroup, partsMeta.hp_reference_chamber, handles);

  // 5. SOLENOID VALVE MANIFOLD & PRESSURE TRANSDUCER (+Y)
  const valveGroup = new THREE.Group();
  const manifoldBlock = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.068, 0.11), slateMat);
  manifoldBlock.position.set(0.06, deckY + 0.02, -0.14);
  // 3 compact solenoid valve coils
  [-0.08, 0.0, 0.08].forEach((ox, idx) => {
    const coil = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.024, 0.062, 14), idx === 1 ? tealMat : navyMat);
    coil.position.set(0.06 + ox, deckY + 0.078, -0.14);
    valveGroup.add(coil);
  });
  // Precision pressure transducer barrel
  const transducer = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.024, 0.095, 16), steelMat);
  transducer.position.set(0.20, deckY + 0.088, -0.14);
  const transCap = new THREE.Mesh(new THREE.CylinderGeometry(0.026, 0.026, 0.020, 14), cyanMat);
  transCap.position.set(0.20, deckY + 0.14, -0.14);
  // Connecting copper/steel He capillary tube
  const gasLine = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, 0.24, 8), steelMat);
  gasLine.rotation.z = Math.PI / 2;
  gasLine.position.set(0.06, deckY + 0.02, -0.06);

  valveGroup.add(manifoldBlock, transducer, transCap, gasLine);
  registerInstrumentPart(root, valveGroup, partsMeta.hp_valve_manifold, handles);

  // 6. FRONT LCD — g/cm³ / He Pressure (+Z)
  const uiGroup = new THREE.Group();
  const scrPivot = new THREE.Group();
  scrPivot.position.set(0.0, footH + 0.155, 0.292);
  scrPivot.rotation.x = -0.28;
  const bezel = new THREE.Mesh(new THREE.BoxGeometry(0.50, 0.21, 0.030), navyMat);
  const trim = new THREE.Mesh(new THREE.BoxGeometry(0.51, 0.014, 0.036), tealMat);
  trim.position.set(0, -0.105, 0);
  const lcd = new THREE.Mesh(
    new THREE.PlaneGeometry(0.44, 0.168),
    new THREE.MeshBasicMaterial({ map: createPycnometerScreenTexture() })
  );
  lcd.position.set(0, 0.004, 0.017);
  scrPivot.add(bezel, trim, lcd);
  uiGroup.add(scrPivot);
  registerInstrumentPart(root, uiGroup, partsMeta.hp_front_lcd, handles);

  root.updateMatrixWorld(true);
  const boundingBox = new THREE.Box3().setFromObject(root);
  const triangleCount = countObjectTriangles(root);

  return { root, parts: handles, source: 'procedural', triangleCount, boundingBox };
}
