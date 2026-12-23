import * as THREE from 'three';
import type {
  Instrument3DAssembly,
  Instrument3DCameraPreset,
  Instrument3DPartHandle,
  Instrument3DPartMetadata,
} from '../../types/instrument3DModel';
import { countObjectTriangles, registerInstrumentPart } from '../instrument3DGlbLoader';

export const partsMeta: Record<string, Instrument3DPartMetadata> = {
  fp_main_base: {
    id: 'fp_main_base',
    nameAr: 'القاعدة الرئيسية وكتلة التسخين العازلة ومروحة التبريد',
    nameEn: 'Main Base, Heating Block & Cooling Fan',
    roleAr:
      'يحيط بوعاء الاختبار فرن دائري معزول بمروحة تبريد قسرية سريعة لتخفيض الحرارة بعد الفحص وفق مواصفة Pensky-Martens ASTM D93.',
    roleEn:
      'Houses the insulated circular Pensky-Martens heating mantle and forced-air cooling fan for rapid turnaround between ASTM D93 runs.',
    specsAr: 'معيار ASTM D93 • حتى 400 °C • مروحة تبريد سريعة',
    specsEn: 'ASTM D93 / ISO 2719 • Up to 400 °C • Rapid Air Cooling',
    accentHex: '#1E293B',
    explodeOffset: [0, 0, 0],
  },
  fp_brass_cup: {
    id: 'fp_brass_cup',
    nameAr: 'كأس الاختبار النحاسي ذو الحافة ومقبض العزل',
    nameEn: 'Brass Closed-Cup Test Vessel & Insulated Handle',
    roleAr:
      'كأس نحاسي مصقول عالي التوصيل الحراري يحوي عينة الوقود أو الزيت حتى علامة الحافة الداخلية لضمان تسخين متجانس ودقيق.',
    roleEn:
      'High-conductivity machined brass vessel filled to the internal scribe mark with an insulated handle for safe post-test removal.',
    specsAr: 'نحاس أصفر مصقول • علامة تعبئة داخلية • مقبض عازل',
    specsEn: 'Machined Brass Cup • Internal Fill Mark • Insulated Grip',
    accentHex: '#D97706',
    explodeOffset: [0, 0.16, 0.56],
  },
  fp_test_cover: {
    id: 'fp_test_cover',
    nameAr: 'الغطاء الميكانيكي المفصلي ذو الفتحة المنزلقة',
    nameEn: 'Test Cover with Sliding Shutter',
    roleAr:
      'يحكم إغلاق كأس الاختبار ويفتح آلياً فتحة منزلقة لحظة تقريب مصدر الإشعال لاختبار اشتعال الأبخرة المتصاعدة فوق سطح العينة.',
    roleEn:
      'Seals the brass cup and actuates a precision sliding shutter opening ports momentarily as the igniter dips toward the vapor space.',
    specsAr: 'غطاء نحاسي/فولاذي • فتحة منزلقة آلية • إحكام بخار',
    specsEn: 'Mechanical Cover • Automated Shutter • Vapor Containment',
    accentHex: '#64748B',
    explodeOffset: [0, 0.50, 0.06],
  },
  fp_igniter_detector: {
    id: 'fp_igniter_detector',
    nameAr: 'ذراع الإشعال الكهربائي وحساس الكشف الضوئي عن الوميض',
    nameEn: 'Igniter Arm & Optical Flash Detector',
    roleAr:
      'يُنزِل شرارة الإشعال أو شعلة الغاز بدقة إلى داخل الكأس ثم يرصد وميض اللهب لحظياً عبر حساس حراري/تأيني لإيقاف التجربة وتثبيت القراءة.',
    roleEn:
      'Lowers the electric/gas igniter head through the open shutter while the ionization/optical detector captures the exact flash event.',
    specsAr: 'إشعال كهربائي/غازي • كاشف وميض فوري • إيقاف أمان',
    specsEn: 'Electric/Gas Igniter • Optical/Ion Detector • Auto Quench',
    accentHex: '#F97316',
    explodeOffset: [0.46, 0.36, 0.12],
  },
  fp_stirrer_probe: {
    id: 'fp_stirrer_probe',
    nameAr: 'محرك وعمود التحريك ومسبار الحرارة Pt100',
    nameEn: 'Stirrer Drive Motor, Shaft & Temp Probe',
    roleAr:
      'يحرّك العينة باستمرار بسرعة قياسية (90–120 rpm) لتوحيد درجة الحرارة بينما يتتبع مسبار Pt100 المغمور ارتفاع الحرارة بدقة.',
    roleEn:
      'Rotates the dual-blade stirrer at 90–120 rpm for uniform heating while the immersed Pt100 RTD tracks sample temperature continuously.',
    specsAr: 'سرعة 90–120 rpm • مسبار Pt100 معزول • تعويض بارومتري',
    specsEn: '90–120 rpm Stirrer • Immersed Pt100 RTD • Baro Correction',
    accentHex: '#0D9488',
    explodeOffset: [-0.44, 0.40, 0.08],
  },
  fp_touchscreen: {
    id: 'fp_touchscreen',
    nameAr: 'الشاشة الأمامية المائلة ولوحة الأمان',
    nameEn: 'Sloped Touchscreen & Safety Panel',
    roleAr:
      'تعرض درجة الحرارة اللحظية وحالة الإشعال والضغط الجوي المصحّح مع زر إيقاف طوارئ واضح للسلامة المخبرية.',
    roleEn:
      'Displays live sample temperature, igniter status, and barometrically corrected flash point alongside an illuminated emergency stop key.',
    specsAr: 'قراءة 93.5 °C • تصحيح ضغط جوي • زر طوارئ',
    specsEn: '93.5 °C Readout • Barometric Correction • E-Stop Safety',
    accentHex: '#0284C7',
    explodeOffset: [0.30, 0.04, 0.50],
  },
};

export const cameraPreset: Instrument3DCameraPreset = {
  viewDirection: [1.95, 1.24, 2.8],
  fovDeg: 36,
  targetHeightFill: 0.66,
  usableHeightMarginFactor: 0.94,
  targetWidthFill: 0.86,
};

function createFlashScreenTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 200;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(0, 0, 512, 200);
    ctx.strokeStyle = '#f59e0b';
    ctx.lineWidth = 4;
    ctx.strokeRect(8, 8, 496, 184);

    ctx.fillStyle = '#f59e0b';
    ctx.fillRect(18, 18, 12, 164);

    ctx.fillStyle = '#94a3b8';
    ctx.font = 'bold 20px ui-monospace, monospace';
    ctx.fillText('PENSKY-MARTENS • ASTM D93', 44, 46);

    ctx.fillStyle = '#fb923c';
    ctx.font = 'bold 62px ui-monospace, monospace';
    ctx.fillText('93.5 °C', 44, 120);

    ctx.fillStyle = '#2dd4bf';
    ctx.font = 'bold 24px ui-monospace, monospace';
    ctx.fillText('FLASH OK', 348, 114);

    ctx.fillStyle = '#cbd5e1';
    ctx.font = '600 18px ui-monospace, monospace';
    ctx.fillText('STIR: 105 rpm  •  101.3 kPa  •  PROC A', 44, 166);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  return tex;
}

export function build(): Instrument3DAssembly {
  const root = new THREE.Group();
  root.name = 'generic_flash_point_tester_procedural';
  const handles: Instrument3DPartHandle[] = [];

  const bodyMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.34, metalness: 0.24 });
  const navyMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.44, metalness: 0.3 });
  const slateMat = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.46, metalness: 0.36 });
  const steelMat = new THREE.MeshStandardMaterial({ color: 0xd4dde8, roughness: 0.18, metalness: 0.9 });
  const brassMat = new THREE.MeshStandardMaterial({ color: 0xd97706, roughness: 0.22, metalness: 0.82 });
  const tealMat = new THREE.MeshStandardMaterial({ color: 0x0d9488, roughness: 0.3, metalness: 0.22 });
  const amberWarnMat = new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.32, metalness: 0.2 });
  const rubberMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.92 });
  const fuelMat = new THREE.MeshStandardMaterial({
    color: 0xb45309,
    transparent: true,
    opacity: 0.62,
    roughness: 0.12,
  });

  const footH = 0.04;

  // 1. MAIN BASE, INSULATED HEATING BLOCK & COOLING FAN (FIXED)
  const base = new THREE.Group();
  [
    [-0.48, -0.38],
    [0.48, -0.38],
    [-0.48, 0.38],
    [0.48, 0.38],
  ].forEach(([fx, fz]) => {
    const f = new THREE.Mesh(new THREE.CylinderGeometry(0.054, 0.062, footH, 12), rubberMat);
    f.position.set(fx, footH / 2, fz);
    base.add(f);
  });

  const lowerChassis = new THREE.Mesh(new THREE.BoxGeometry(1.16, 0.34, 0.98), navyMat);
  lowerChassis.position.set(0, footH + 0.17, 0);
  const topSilver = new THREE.Mesh(new THREE.BoxGeometry(1.18, 0.045, 1.0), bodyMat);
  topSilver.position.set(0, footH + 0.36, 0);
  const amberStrip = new THREE.Mesh(new THREE.BoxGeometry(1.20, 0.032, 1.02), amberWarnMat);
  amberStrip.position.set(0, footH + 0.33, 0);

  // Circular insulated heating block sitting prominently on top
  const heaterBlock = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.34, 0.26, 26), slateMat);
  heaterBlock.position.set(0, footH + 0.50, -0.06);
  const heaterWell = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 0.06, 22), rubberMat);
  heaterWell.position.set(0, footH + 0.62, -0.06);

  // Side cooling fan grille ring
  const fanRing = new THREE.Mesh(new THREE.TorusGeometry(0.11, 0.015, 8, 20), steelMat);
  fanRing.rotation.y = Math.PI / 2;
  fanRing.position.set(-0.585, footH + 0.18, -0.04);

  base.add(lowerChassis, topSilver, amberStrip, heaterBlock, heaterWell, fanRing);
  registerInstrumentPart(root, base, partsMeta.fp_main_base, handles);

  // 2. BRASS CLOSED-CUP TEST VESSEL & INSULATED HANDLE (+Z)
  const cupGroup = new THREE.Group();
  const cupWall = new THREE.Mesh(new THREE.CylinderGeometry(0.185, 0.175, 0.22, 24), brassMat);
  cupWall.position.set(0, footH + 0.57, -0.06);
  const cupFlange = new THREE.Mesh(new THREE.CylinderGeometry(0.215, 0.215, 0.025, 24), brassMat);
  cupFlange.position.set(0, footH + 0.675, -0.06);
  const fuelDisk = new THREE.Mesh(new THREE.CylinderGeometry(0.165, 0.165, 0.02, 20), fuelMat);
  fuelDisk.position.set(0, footH + 0.65, -0.06);
  const handleRod = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.22, 10), rubberMat);
  handleRod.rotation.x = Math.PI / 2;
  handleRod.position.set(0, footH + 0.63, 0.22);
  cupGroup.add(cupWall, cupFlange, fuelDisk, handleRod);
  registerInstrumentPart(root, cupGroup, partsMeta.fp_brass_cup, handles);

  // 3. HINGED MECHANICAL TEST COVER WITH SLIDING SHUTTER (+Y)
  const coverGroup = new THREE.Group();
  const coverDisc = new THREE.Mesh(new THREE.CylinderGeometry(0.225, 0.225, 0.048, 24), steelMat);
  coverDisc.position.set(0, footH + 0.71, -0.06);
  const shutterBlade = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.02, 0.14), brassMat);
  shutterBlade.position.set(0.04, footH + 0.74, -0.02);
  const rearHinge = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.08, 0.10), navyMat);
  rearHinge.position.set(0, footH + 0.70, -0.28);
  coverGroup.add(coverDisc, shutterBlade, rearHinge);
  registerInstrumentPart(root, coverGroup, partsMeta.fp_test_cover, handles);

  // 4. IGNITER ARM & OPTICAL FLASH DETECTOR (+X, +Y)
  const igGroup = new THREE.Group();
  const igTower = new THREE.Mesh(new THREE.CylinderGeometry(0.048, 0.056, 0.26, 14), navyMat);
  igTower.position.set(0.32, footH + 0.56, -0.10);
  const igArm = new THREE.Mesh(new THREE.BoxGeometry(0.30, 0.042, 0.06), steelMat);
  igArm.position.set(0.20, footH + 0.80, -0.06);
  const igTip = new THREE.Mesh(
    new THREE.SphereGeometry(0.022, 10, 10),
    new THREE.MeshStandardMaterial({ color: 0xfb923c, emissive: 0xea580c, emissiveIntensity: 0.6, roughness: 0.3 })
  );
  igTip.position.set(0.06, footH + 0.77, -0.06);
  const detPost = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.016, 0.14, 10), tealMat);
  detPost.position.set(0.12, footH + 0.80, 0.02);
  igGroup.add(igTower, igArm, igTip, detPost);
  registerInstrumentPart(root, igGroup, partsMeta.fp_igniter_detector, handles);

  // 5. STIRRER DRIVE MOTOR, SHAFT & Pt100 PROBE (-X, +Y)
  const stirGroup = new THREE.Group();
  const motor = new THREE.Mesh(new THREE.CylinderGeometry(0.072, 0.078, 0.18, 16), slateMat);
  motor.position.set(-0.02, footH + 0.90, -0.06);
  const motorCap = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.075, 0.036, 16), tealMat);
  motorCap.position.set(-0.02, footH + 0.99, -0.06);
  const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.24, 10), steelMat);
  shaft.position.set(-0.02, footH + 0.70, -0.06);
  const rtd = new THREE.Mesh(new THREE.CylinderGeometry(0.01, 0.01, 0.26, 8), tealMat);
  rtd.position.set(-0.14, footH + 0.74, -0.04);
  const armBracket = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.04, 0.08), navyMat);
  armBracket.position.set(-0.14, footH + 0.88, -0.06);
  stirGroup.add(motor, motorCap, shaft, rtd, armBracket);
  registerInstrumentPart(root, stirGroup, partsMeta.fp_stirrer_probe, handles);

  // 6. SLOPED FRONT TOUCHSCREEN & SAFETY PANEL (+X, +Z)
  const scrPivot = new THREE.Group();
  scrPivot.position.set(0, footH + 0.20, 0.50);
  scrPivot.rotation.x = -0.36;
  const scrFrame = new THREE.Mesh(new THREE.BoxGeometry(0.92, 0.28, 0.05), navyMat);
  const scrFace = new THREE.Mesh(
    new THREE.PlaneGeometry(0.64, 0.22),
    new THREE.MeshBasicMaterial({ map: createFlashScreenTexture() })
  );
  scrFace.position.set(-0.08, 0, 0.028);
  const estop = new THREE.Mesh(
    new THREE.CylinderGeometry(0.048, 0.052, 0.036, 16),
    new THREE.MeshStandardMaterial({ color: 0xef4444, roughness: 0.3 })
  );
  estop.rotation.x = Math.PI / 2;
  estop.position.set(0.36, 0, 0.032);
  scrPivot.add(scrFrame, scrFace, estop);
  registerInstrumentPart(root, scrPivot, partsMeta.fp_touchscreen, handles);

  root.updateMatrixWorld(true);
  const boundingBox = new THREE.Box3().setFromObject(root);
  const triangleCount = countObjectTriangles(root);

  return { root, parts: handles, source: 'procedural', triangleCount, boundingBox };
}
