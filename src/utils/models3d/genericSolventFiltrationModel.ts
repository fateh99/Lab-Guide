import * as THREE from 'three';
import type {
  Instrument3DAssembly,
  Instrument3DCameraPreset,
  Instrument3DPartHandle,
  Instrument3DPartMetadata,
} from '../../types/instrument3DModel';
import { countObjectTriangles, registerInstrumentPart } from '../instrument3DGlbLoader';

export const partsMeta: Record<string, Instrument3DPartMetadata> = {
  sf_filter_flask: {
    id: 'sf_filter_flask',
    nameAr: 'دورق الاستقبال المفرّغ ذو الذراع الجانبية',
    nameEn: 'Heavy-Wall Filter Flask with Side Arm',
    roleAr:
      'دورق إرلنماير سميك الجدران يتحمل التفريغ العالي ويستقبل الطور المتحرك المرشّح والمنزوع الغازات قبل نقله إلى زجاجات الـ HPLC.',
    roleEn:
      'Heavy-wall borosilicate Erlenmeyer receiver withstanding full vacuum while collecting clarified, degassed HPLC mobile phase.',
    specsAr: 'سعة 1000 mL • ذراع جانبية للتفريغ • زجاج بوروسيليكات',
    specsEn: '1000 mL Receiver • Side Vacuum Barb • Heavy-Wall Glass',
    accentHex: '#38BDF8',
    explodeOffset: [0, 0, 0],
  },
  sf_fritted_base: {
    id: 'sf_fritted_base',
    nameAr: 'القاعدة الزجاجية المسامية وسدادة التثبيت',
    nameEn: 'Fritted Glass Support Base & PTFE Joint',
    roleAr:
      'قرص زجاجي مسامي مسطح يدعم غشاء الترشيح الرقيق دون تمزق مع وصلة PTFE/سيليكون تحكم الإغلاق على عنق الدورق.',
    roleEn:
      'Flat sintered-glass support frit evenly backs the delicate membrane under vacuum, seated on a leak-tight ground joint.',
    specsAr: 'دعم مسامي 47 مم • وصلة 40/35 قياسية • تدفق عالٍ',
    specsEn: '47 mm Support Frit • Standard Taper Joint • High Flow',
    accentHex: '#64748B',
    explodeOffset: [0, 0.22, 0.0],
  },
  sf_membrane_disc: {
    id: 'sf_membrane_disc',
    nameAr: 'غشاء الترشيح 0.45 / 0.22 µm بقطر 47 مم',
    nameEn: '47 mm Membrane Filter Disc',
    roleAr:
      'يحتجز الجسيمات الدقيقة والبلورات والشوائب لحماية مضخات وأعمدة الكروماتوغرافيا السائلة (HPLC / UHPLC) من الانسداد.',
    roleEn:
      'Microporous PTFE/nylon membrane retains fine particulates and precipitates protecting HPLC pumps, valves, and analytical columns.',
    specsAr: 'قطر 47 مم • مسامية 0.45/0.22 µm • خامل للمذيبات',
    specsEn: '47 mm Disc • 0.45 / 0.22 µm • PTFE / Nylon Grade',
    accentHex: '#E2E8F0',
    explodeOffset: [0, 0.36, 0.36],
  },
  sf_spring_clamp: {
    id: 'sf_spring_clamp',
    nameAr: 'مشبك الألمنيوم النابضي للإحكام',
    nameEn: 'Anodized Aluminum Spring Clamp',
    roleAr:
      'يضغط شفتَي القمع العلوي والقاعدة المسامية على حافة الغشاء بالتساوي لمنع تسرب المذيب أو دخول الهواء الجانبي.',
    roleEn:
      'Spring-loaded anodized aluminum clamp compresses both glass flanges evenly around the membrane edge preventing bypass leakage.',
    specsAr: 'ألمنيوم مؤكسد أسود/فيروزي • ضغط متساوٍ • تركيب سريع',
    specsEn: 'Anodized Alloy • Uniform Seal Force • One-Hand Clip',
    accentHex: '#0D9488',
    explodeOffset: [-0.36, 0.32, 0.06],
  },
  sf_glass_funnel: {
    id: 'sf_glass_funnel',
    nameAr: 'القمع الزجاجي العلوي المدرج والغطاء',
    nameEn: 'Graduated Glass Funnel & Cover',
    roleAr:
      'يستقبل الطور المتحرك الخام ويُظهر حجم الدفعة تدريجياً حتى 300/500 mL مع غطاء علوي يمنع تطاير الأبخرة وسقوط الغبار.',
    roleEn:
      'Graduated borosilicate upper funnel (300/500 mL) holds unfiltered mobile phase beneath a loose dust-shielding PTFE cover.',
    specsAr: 'مدرّج 300/500 mL • غطاء واقٍ من الغبار • بوروسيليكات',
    specsEn: '300/500 mL Graduated • Dust Cover • Borosilicate Glass',
    accentHex: '#0284C7',
    explodeOffset: [0, 0.56, 0.0],
  },
  sf_vacuum_pump: {
    id: 'sf_vacuum_pump',
    nameAr: 'مضخة التفريغ الجافة وخرطوم السيليكون',
    nameEn: 'Compact Diaphragm Vacuum Pump & Tubing',
    roleAr:
      'تولّد ضغطاً سلبياً نظيفاً خالياً من الزيت يسحب المذيب عبر الغشاء ويساعد على نزع الغازات الذائبة لتفادي فقاعات الكاشف.',
    roleEn:
      'Oil-free compact diaphragm pump pulls clean vacuum through silicone tubing driving fast filtration and effective degassing.',
    specsAr: 'مضخة غشائية جافة • بدون زيت • خرطوم سيليكون مقوّى',
    specsEn: 'Oil-Free Diaphragm • Quiet Pump • Vacuum Tubing',
    accentHex: '#1E293B',
    explodeOffset: [0.40, 0.04, 0.24],
  },
};

export const cameraPreset: Instrument3DCameraPreset = {
  viewDirection: [1.8, 1.02, 2.95],
  fovDeg: 36,
  targetHeightFill: 0.66,
  usableHeightMarginFactor: 0.94,
  targetWidthFill: 0.86,
};

export function build(): Instrument3DAssembly {
  const root = new THREE.Group();
  root.name = 'generic_solvent_filtration_procedural';
  const handles: Instrument3DPartHandle[] = [];

  const navyMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.44, metalness: 0.3 });
  const slateMat = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.46, metalness: 0.36 });
  const steelMat = new THREE.MeshStandardMaterial({ color: 0xd4dde8, roughness: 0.18, metalness: 0.9 });
  const tealMat = new THREE.MeshStandardMaterial({ color: 0x0d9488, roughness: 0.28, metalness: 0.26 });
  const whiteMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.45, metalness: 0.04 });
  const rubberMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.92 });
  const glassMat = new THREE.MeshStandardMaterial({
    color: 0xdbeafe,
    transparent: true,
    opacity: 0.34,
    roughness: 0.08,
    depthWrite: false,
    side: THREE.DoubleSide,
  });
  const liqMat = new THREE.MeshStandardMaterial({
    color: 0x38bdf8,
    transparent: true,
    opacity: 0.38,
    roughness: 0.1,
    depthWrite: false,
  });

  const fx = -0.26;

  // 1. HEAVY-WALL ERLENMEYER FILTER FLASK WITH SIDE ARM (FIXED)
  const flaskGroup = new THREE.Group();
  const basePlate = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.045, 0.68), navyMat);
  basePlate.position.set(fx, 0.0225, 0);
  const flaskCone = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.28, 0.44, 24), glassMat);
  flaskCone.position.set(fx, 0.265, 0);
  const flaskLiq = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.26, 0.20, 22), liqMat);
  flaskLiq.position.set(fx, 0.15, 0);
  const flaskNeck = new THREE.Mesh(new THREE.CylinderGeometry(0.088, 0.11, 0.14, 20), glassMat);
  flaskNeck.position.set(fx, 0.54, 0);
  const sideBarb = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.022, 0.14, 10), glassMat);
  sideBarb.rotation.z = Math.PI / 2;
  sideBarb.position.set(fx + 0.16, 0.52, 0);
  flaskGroup.add(basePlate, flaskCone, flaskLiq, flaskNeck, sideBarb);
  registerInstrumentPart(root, flaskGroup, partsMeta.sf_filter_flask, handles);

  // 2. FRITTED GLASS SUPPORT BASE & PTFE JOINT (+Y)
  const fritGroup = new THREE.Group();
  const stopper = new THREE.Mesh(new THREE.CylinderGeometry(0.084, 0.072, 0.09, 18), rubberMat);
  stopper.position.set(fx, 0.60, 0);
  const supportStem = new THREE.Mesh(new THREE.CylinderGeometry(0.048, 0.036, 0.10, 14), glassMat);
  supportStem.position.set(fx, 0.68, 0);
  const fritDisc = new THREE.Mesh(new THREE.CylinderGeometry(0.135, 0.135, 0.036, 22), whiteMat);
  fritDisc.position.set(fx, 0.74, 0);
  fritGroup.add(stopper, supportStem, fritDisc);
  registerInstrumentPart(root, fritGroup, partsMeta.sf_fritted_base, handles);

  // 3. 47 mm MEMBRANE FILTER DISC (+Y, +Z highlighted clearly)
  const memGroup = new THREE.Group();
  const memDisc = new THREE.Mesh(new THREE.CylinderGeometry(0.128, 0.128, 0.012, 24), whiteMat);
  memDisc.position.set(fx, 0.768, 0);
  const memRim = new THREE.Mesh(new THREE.TorusGeometry(0.128, 0.006, 6, 24), tealMat);
  memRim.rotation.x = Math.PI / 2;
  memRim.position.set(fx, 0.77, 0);
  memGroup.add(memDisc, memRim);
  registerInstrumentPart(root, memGroup, partsMeta.sf_membrane_disc, handles);

  // 4. ANODIZED ALUMINUM SPRING CLAMP (-X, +Y)
  const clampGroup = new THREE.Group();
  const clampRing = new THREE.Mesh(new THREE.TorusGeometry(0.155, 0.018, 8, 24), tealMat);
  clampRing.rotation.x = Math.PI / 2;
  clampRing.position.set(fx, 0.77, 0);
  const gripL = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.036, 0.05), navyMat);
  gripL.position.set(fx - 0.18, 0.77, 0.04);
  const gripR = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.036, 0.05), navyMat);
  gripR.position.set(fx - 0.18, 0.77, -0.04);
  clampGroup.add(clampRing, gripL, gripR);
  registerInstrumentPart(root, clampGroup, partsMeta.sf_spring_clamp, handles);

  // 5. GRADUATED GLASS FUNNEL & COVER (+Y top)
  const funGroup = new THREE.Group();
  const funBase = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.135, 0.08, 22), glassMat);
  funBase.position.set(fx, 0.82, 0);
  const funBody = new THREE.Mesh(new THREE.CylinderGeometry(0.20, 0.16, 0.42, 24, 1, true), glassMat);
  funBody.position.set(fx, 1.07, 0);
  const funLiq = new THREE.Mesh(new THREE.CylinderGeometry(0.182, 0.158, 0.18, 22), liqMat);
  funLiq.position.set(fx, 0.96, 0);
  const funCover = new THREE.Mesh(new THREE.CylinderGeometry(0.215, 0.215, 0.03, 24), steelMat);
  funCover.position.set(fx, 1.29, 0);
  funGroup.add(funBase, funBody, funLiq, funCover);
  registerInstrumentPart(root, funGroup, partsMeta.sf_glass_funnel, handles);

  // 6. COMPACT DIAPHRAGM VACUUM PUMP & SILICONE TUBING (+X, +Z)
  const pumpGroup = new THREE.Group();
  const px = 0.40;
  const pFoot = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.045, 0.42), rubberMat);
  pFoot.position.set(px, 0.0225, 0.02);
  const pBody = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.28, 0.38), slateMat);
  pBody.position.set(px, 0.185, 0.02);
  const pHead = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.12, 16), navyMat);
  pHead.position.set(px, 0.36, 0.02);
  const pTrim = new THREE.Mesh(new THREE.BoxGeometry(0.37, 0.028, 0.39), tealMat);
  pTrim.position.set(px, 0.31, 0.02);
  const hoseCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(fx + 0.22, 0.52, 0),
    new THREE.Vector3(0.14, 0.50, 0.04),
    new THREE.Vector3(px - 0.04, 0.40, 0.02),
  ]);
  const hose = new THREE.Mesh(new THREE.TubeGeometry(hoseCurve, 14, 0.015, 8, false), tealMat);
  pumpGroup.add(pFoot, pBody, pHead, pTrim, hose);
  registerInstrumentPart(root, pumpGroup, partsMeta.sf_vacuum_pump, handles);

  root.updateMatrixWorld(true);
  const boundingBox = new THREE.Box3().setFromObject(root);
  const triangleCount = countObjectTriangles(root);

  return { root, parts: handles, source: 'procedural', triangleCount, boundingBox };
}
