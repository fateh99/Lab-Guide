import * as THREE from 'three';
import type {
  Instrument3DAssembly,
  Instrument3DCameraPreset,
  Instrument3DPartHandle,
  Instrument3DPartMetadata,
} from '../../types/instrument3DModel';
import { countObjectTriangles, registerInstrumentPart } from '../instrument3DGlbLoader';

export const partsMeta: Record<string, Instrument3DPartMetadata> = {
  hd_main_chassis: {
    id: 'hd_main_chassis',
    nameAr: 'القاعدة الرئيسية وحجرة جمع الفتات',
    nameEn: 'Main Chassis & Debris Drawer',
    roleAr:
      'قاعدة مكتبية أفقية صلبة تعزل اهتزازات الكسر وتضم درجاً أمامياً منزلقاً لجمع فتات الأقراص المكسورة بسرعة وسهولة تنظيف.',
    roleEn:
      'Rigid horizontal benchtop frame damping fracture shock, equipped with a pull-out lower drawer collecting crushed tablet fragments.',
    specsAr: 'هيكل معدني صلب • درج فتات قابل للسحب • أرجل مانعة للانزلاق',
    specsEn: 'Rigid Bench Frame • Debris Catch Drawer • Rubber Feet',
    accentHex: '#1E293B',
    explodeOffset: [0, 0, 0],
  },
  hd_motorized_jaw: {
    id: 'hd_motorized_jaw',
    nameAr: 'فك الكبس المتحرك وخلية قياس القوة',
    nameEn: 'Motorized Jaw & Precision Load Cell',
    roleAr:
      'يتحرك الفك آلياً بسرعة ثابتة لضغط القرص حتى الانكسار بينما تقيس خلية الحمل الرقمية قوة السحق بدقة عالية (N / kp).',
    roleEn:
      'Lead-screw-driven moving jaw compressing the tablet at constant rate while a strain-gauge load cell records peak breaking force (N / kp).',
    specsAr: 'سرعة كبس ثابتة • مدى 5–500 N • دقة ±0.5%',
    specsEn: 'Constant Speed Drive • 5–500 N Load Cell • ±0.5%',
    accentHex: '#0D9488',
    explodeOffset: [-0.36, 0.04, 0.28],
  },
  hd_fixed_anvil_guard: {
    id: 'hd_fixed_anvil_guard',
    nameAr: 'منصة الفك الثابت وقرص العينة وغطاء الأمان الشفاف',
    nameEn: 'Fixed Anvil Jaw, Tablet Sample & Safety Guard',
    roleAr:
      'سطح ارتكاز فولاذي مقابل يثبت القرص الدوائي أثناء الاختبار تحت حاجز أمان شفاف يمنع تطاير الشظايا عند لحظة الكسر.',
    roleEn:
      'Opposing stainless anvil jaw cradling the white tablet sample underneath a clear safety shield retaining flying fragments upon fracture.',
    specsAr: 'فك فولاذي مصقول • غطاء أمان شفاف • قرص اختبار قياسي',
    specsEn: 'Polished Steel Anvil • Clear Safety Guard • Tablet Stage',
    accentHex: '#38BDF8',
    explodeOffset: [0, 0.04, 0.42],
  },
  hd_carousel_gauge: {
    id: 'hd_carousel_gauge',
    nameAr: 'آلية قياس السمك والقطر ودوار التلقيم',
    nameEn: 'Thickness/Diameter Gauge & Tablet Carousel',
    roleAr:
      'يقيس الميكرومتر الضوئي/الميكانيكي سمك القرص وقطره تلقائياً قبل الكبس بينما ينقل الدوار عدة أقراص بالتتابع دون تدخل يدوي.',
    roleEn:
      'Integrated gauge measuring tablet thickness and diameter prior to crushing, fed sequentially by a rotating multi-position carousel.',
    specsAr: 'قياس سمك وقطر mm • تلقيم دوار متسلسل • USP <1217>',
    specsEn: 'Thickness/Diameter (mm) • Feed Carousel • USP <1217>',
    accentHex: '#06B6D4',
    explodeOffset: [0, 0.34, 0.02],
  },
  hd_touchscreen: {
    id: 'hd_touchscreen',
    nameAr: 'وحدة العرض الرقمية ولوحة التحكم (N / kp / mm)',
    nameEn: 'Front Touchscreen — N / kp / mm',
    roleAr:
      'شاشة لمس أمامية مائلة تعرض لحظياً قوة الكسر بالنيوتن (N) والكيلوبوند (kp) وأبعاد القرص (mm) مع حساب المتوسط والانحراف.',
    roleEn:
      'Angled capacitive display showing live breaking force (N / kp), tablet diameter and thickness (mm), and batch mean/RSD statistics.',
    specsAr: '124.5 N / 12.7 kp • 10.2 mm • إحصائيات الدفعة',
    specsEn: 'N / kp / mm Readout • Auto Statistics • Touch UI',
    accentHex: '#0284C7',
    explodeOffset: [0.34, 0.06, 0.36],
  },
};

export const cameraPreset: Instrument3DCameraPreset = {
  viewDirection: [1.80, 1.12, 2.9],
  fovDeg: 36,
  targetHeightFill: 0.65,
  usableHeightMarginFactor: 0.94,
  targetWidthFill: 0.86,
};

function createHardnessScreenTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 176;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#07131e';
    ctx.fillRect(0, 0, 512, 176);
    ctx.strokeStyle = '#0d9488';
    ctx.lineWidth = 4;
    ctx.strokeRect(8, 8, 496, 160);
    ctx.fillStyle = '#06b6d4';
    ctx.fillRect(18, 18, 10, 140);

    ctx.fillStyle = '#94a3b8';
    ctx.font = 'bold 17px ui-monospace, monospace';
    ctx.fillText('TABLET HARDNESS  •  USP <1217>', 42, 42);

    ctx.fillStyle = '#38bdf8';
    ctx.font = 'bold 48px ui-monospace, monospace';
    ctx.fillText('124.5', 42, 104);
    ctx.font = 'bold 24px ui-monospace, monospace';
    ctx.fillStyle = '#2dd4bf';
    ctx.fillText('N', 208, 102);

    ctx.fillStyle = '#f8fafc';
    ctx.font = 'bold 30px ui-monospace, monospace';
    ctx.fillText('12.7 kp', 284, 88);
    ctx.fillStyle = '#fbbf24';
    ctx.font = 'bold 22px ui-monospace, monospace';
    ctx.fillText('Ø 10.2 mm | H 4.1 mm', 248, 134);

    ctx.fillStyle = '#10b981';
    ctx.font = 'bold 16px ui-monospace, monospace';
    ctx.fillText('● BREAK OK   n=10', 42, 146);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  return tex;
}

export function build(): Instrument3DAssembly {
  const root = new THREE.Group();
  root.name = 'generic_hardness_procedural';
  const handles: Instrument3DPartHandle[] = [];

  const bodyWhite = new THREE.MeshStandardMaterial({ color: 0xeef3f8, roughness: 0.34, metalness: 0.12 });
  const navyMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.42, metalness: 0.3 });
  const slateMat = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.46, metalness: 0.36 });
  const steelMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.18, metalness: 0.9 });
  const tealMat = new THREE.MeshStandardMaterial({ color: 0x0d9488, roughness: 0.28, metalness: 0.22 });
  const cyanMat = new THREE.MeshStandardMaterial({ color: 0x06b6d4, roughness: 0.28, metalness: 0.22 });
  const tabletMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.46, metalness: 0.02 });
  const rubberMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.9 });
  const glassMat = new THREE.MeshStandardMaterial({
    color: 0xdbeafe,
    transparent: true,
    opacity: 0.34,
    roughness: 0.08,
    depthWrite: false,
  });

  const footH = 0.036;

  // 1. MAIN CHASSIS & DEBRIS DRAWER (FIXED)
  const chassis = new THREE.Group();
  [
    [-0.56, -0.32],
    [0.56, -0.32],
    [-0.56, 0.32],
    [0.56, 0.32],
  ].forEach(([fx, fz]) => {
    const f = new THREE.Mesh(new THREE.CylinderGeometry(0.048, 0.056, footH, 12), rubberMat);
    f.position.set(fx, footH / 2, fz);
    chassis.add(f);
  });

  const baseSkirt = new THREE.Mesh(new THREE.BoxGeometry(1.32, 0.08, 0.80), navyMat);
  baseSkirt.position.set(0, footH + 0.04, 0);
  const mainBody = new THREE.Mesh(new THREE.BoxGeometry(1.30, 0.22, 0.78), bodyWhite);
  mainBody.position.set(0, footH + 0.19, 0);
  const trim = new THREE.Mesh(new THREE.BoxGeometry(1.32, 0.024, 0.80), tealMat);
  trim.position.set(0, footH + 0.29, 0);

  // Pull-out debris drawer in lower left front
  const drawer = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.075, 0.05), slateMat);
  drawer.position.set(-0.26, footH + 0.10, 0.39);
  const drawerHandle = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.018, 0.026), tealMat);
  drawerHandle.position.set(-0.26, footH + 0.10, 0.422);

  // Rear drive housing spine
  const rearHousing = new THREE.Mesh(new THREE.BoxGeometry(1.22, 0.24, 0.28), bodyWhite);
  rearHousing.position.set(0, footH + 0.41, -0.22);

  chassis.add(baseSkirt, mainBody, trim, drawer, drawerHandle, rearHousing);
  registerInstrumentPart(root, chassis, partsMeta.hd_main_chassis, handles);

  // 2. MOTORIZED JAW & PRECISION LOAD CELL (-X, +Z)
  const jawGroup = new THREE.Group();
  const stageY = footH + 0.35;
  const loadBlock = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.16, 0.24), slateMat);
  loadBlock.position.set(-0.42, stageY + 0.06, 0.08);
  const screwRod = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.24, 12), steelMat);
  screwRod.rotation.z = Math.PI / 2;
  screwRod.position.set(-0.24, stageY + 0.06, 0.08);
  const movingJaw = new THREE.Mesh(new THREE.BoxGeometry(0.075, 0.13, 0.18), steelMat);
  movingJaw.position.set(-0.11, stageY + 0.055, 0.08);
  const jawPad = new THREE.Mesh(new THREE.BoxGeometry(0.018, 0.09, 0.14), tealMat);
  jawPad.position.set(-0.068, stageY + 0.055, 0.08);

  jawGroup.add(loadBlock, screwRod, movingJaw, jawPad);
  registerInstrumentPart(root, jawGroup, partsMeta.hd_motorized_jaw, handles);

  // 3. FIXED ANVIL JAW, TABLET SAMPLE & SAFETY GUARD (+Z)
  const anvilGroup = new THREE.Group();
  const testPlate = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.024, 0.32), slateMat);
  testPlate.position.set(0.08, stageY - 0.03, 0.08);
  const anvilJaw = new THREE.Mesh(new THREE.BoxGeometry(0.075, 0.13, 0.18), navyMat);
  anvilJaw.position.set(0.14, stageY + 0.055, 0.08);
  const anvilFace = new THREE.Mesh(new THREE.BoxGeometry(0.018, 0.09, 0.14), steelMat);
  anvilFace.position.set(0.095, stageY + 0.055, 0.08);

  // White cylindrical pharmaceutical tablet resting cleanly between jaws
  const tablet = new THREE.Mesh(new THREE.CylinderGeometry(0.052, 0.052, 0.032, 18), tabletMat);
  tablet.position.set(0.015, stageY + 0.005, 0.08);
  const scoreLine = new THREE.Mesh(new THREE.BoxGeometry(0.095, 0.006, 0.008), slateMat);
  scoreLine.position.set(0.015, stageY + 0.022, 0.08);

  // Clear fragment safety shield canopy arching over jaws
  const guardTop = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.018, 0.28), glassMat);
  guardTop.position.set(0.02, stageY + 0.18, 0.08);
  const guardFront = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.18, 0.016), glassMat);
  guardFront.position.set(0.02, stageY + 0.09, 0.22);

  anvilGroup.add(testPlate, anvilJaw, anvilFace, tablet, scoreLine, guardTop, guardFront);
  registerInstrumentPart(root, anvilGroup, partsMeta.hd_fixed_anvil_guard, handles);

  // 4. THICKNESS/DIAMETER GAUGE & TABLET CAROUSEL (+Y)
  const carGroup = new THREE.Group();
  const cX = 0.42;
  const cY = footH + 0.36;
  const carousel = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.19, 0.055, 22), navyMat);
  carousel.position.set(cX, cY, -0.02);
  const carRim = new THREE.Mesh(new THREE.TorusGeometry(0.185, 0.01, 6, 22), cyanMat);
  carRim.rotation.x = Math.PI / 2;
  carRim.position.set(cX, cY + 0.025, -0.02);

  // 6 tablets sitting around carousel pockets
  for (let i = 0; i < 6; i++) {
    const a = (i * Math.PI * 2) / 6;
    const t = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.036, 0.022, 12), tabletMat);
    t.position.set(cX + Math.cos(a) * 0.115, cY + 0.038, -0.02 + Math.sin(a) * 0.115);
    carGroup.add(t);
  }
  const thicknessArm = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.11, 0.06), steelMat);
  thicknessArm.position.set(cX - 0.12, cY + 0.11, -0.18);

  carGroup.add(carousel, carRim, thicknessArm);
  registerInstrumentPart(root, carGroup, partsMeta.hd_carousel_gauge, handles);

  // 5. FRONT TOUCHSCREEN — N / kp / mm (+X, +Z)
  const uiGroup = new THREE.Group();
  const scrPivot = new THREE.Group();
  scrPivot.position.set(0.32, footH + 0.16, 0.42);
  scrPivot.rotation.x = -0.32;
  const bezel = new THREE.Mesh(new THREE.BoxGeometry(0.58, 0.21, 0.042), navyMat);
  const lcd = new THREE.Mesh(
    new THREE.PlaneGeometry(0.52, 0.175),
    new THREE.MeshBasicMaterial({ map: createHardnessScreenTexture() })
  );
  lcd.position.set(0, 0, 0.023);
  scrPivot.add(bezel, lcd);
  uiGroup.add(scrPivot);
  registerInstrumentPart(root, uiGroup, partsMeta.hd_touchscreen, handles);

  root.updateMatrixWorld(true);
  const boundingBox = new THREE.Box3().setFromObject(root);
  const triangleCount = countObjectTriangles(root);

  return { root, parts: handles, source: 'procedural', triangleCount, boundingBox };
}
