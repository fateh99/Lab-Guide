import * as THREE from 'three';
import type {
  Instrument3DAssembly,
  Instrument3DCameraPreset,
  Instrument3DPartHandle,
  Instrument3DPartMetadata,
} from '../../types/instrument3DModel';
import { countObjectTriangles, registerInstrumentPart } from '../instrument3DGlbLoader';
import {
  createNirDetectorModule,
  createNirDisplayTexture,
  createNirLightSourceModule,
  createNirMaterials,
} from './NirOpticalBenchHelper';

export const partsMeta: Record<string, Instrument3DPartMetadata> = {
  oct_rugged_chassis: {
    id: 'oct_rugged_chassis',
    nameAr: 'الهيكل الصناعي المحصّن وواقيات الزوايا',
    nameEn: 'Ruggedized Optical Chassis & Corner Bumpers',
    roleAr:
      'يوفر غلافاً صناعياً مؤكسداً مزوّداً بواقيات مطاطية ضد الصدمات لتشغيل الجهاز ميدانياً داخل محطات الوقود ومختبرات المصافي.',
    roleEn:
      'Anodized industrial housing armored with shock-absorbing rubber corner bumpers for refinery bays and portable field fuel testing.',
    specsAr: 'حماية IP65 • هيكل مؤكسد • واقيات مطاطية ضد الصدمات',
    specsEn: 'IP65 Rugged Frame • Anodized Alloy • Shock Bumpers',
    accentHex: '#F59E0B',
    explodeOffset: [0, 0, 0],
  },
  oct_vial_cover: {
    id: 'oct_vial_cover',
    nameAr: 'الغطاء العلوي الواقي من الضوء',
    nameEn: 'Light-Tight Sample Vial Cover',
    roleAr:
      'يغلق حجرة العينة بإحكام لمنع الضوء الخارجي من التداخل مع قراءة الامتصاص الطيفي للوقود في نطاق الأشعة تحت الحمراء القريبة.',
    roleEn:
      'Locks down over the optical vial cavity to block external daylight from corrupting sensitive fuel transmittance spectra.',
    specsAr: 'إغلاق مانع للضوء • مفصل مقوّى • قفل أمان سريع',
    specsEn: 'Light-Tight Lid • Reinforced Hinge • Quick Latch',
    accentHex: '#1E293B',
    explodeOffset: [0, 0.56, 0.16],
  },
  oct_fuel_vial: {
    id: 'oct_fuel_vial',
    nameAr: 'قارورة العينة الزجاجية بوقود الاختبار وحاملها',
    nameEn: 'Optical Fuel Vial/Cuvette & Cell Holder',
    roleAr:
      'تستقبل عينة البنزين أو الديزل الشفافة داخل حجرة محاذاة دقيقة لتمرير حزمة NIR مباشرة دون تلوث أو تبخر للمكونات الطيّارة.',
    roleEn:
      'Precision-aligned borosilicate fuel vial seated in a dark anodized cell holder preventing vapor escape during spectral acquisition.',
    specsAr: 'مسار ضوئي قياسي • غطاء محكم • مقاومة للهيدروكربونات',
    specsEn: 'Precision Optical Path • Sealed Vial • Fuel-Grade Holder',
    accentHex: '#D97706',
    explodeOffset: [0, 0.42, 0.0],
  },
  oct_dual_source: {
    id: 'oct_dual_source',
    nameAr: 'مصدر الضوء الطيفي المزدوج والألياف الضوئية',
    nameEn: 'Dual Tungsten-NIR Lamp & Fiber Optics',
    roleAr:
      'مصباحا تنجستن-هالوجين مزدوجان يضمنان استقرار الإضاءة واستمرارية القياس دون توقف مع نقل نظيف للحزمة عبر الألياف الضوئية.',
    roleEn:
      'Redundant dual tungsten-NIR lamps deliver continuous stabilized illumination through optical fibers directly across the fuel cell.',
    specsAr: 'مصباحان احتياطيان • ألياف ضوئية • استقرار شدة',
    specsEn: 'Dual Tungsten-NIR • Fiber Coupled • Zero-Drift Beam',
    accentHex: '#F59E0B',
    explodeOffset: [-0.50, 0.36, 0.06],
  },
  oct_grating_detector: {
    id: 'oct_grating_detector',
    nameAr: 'المطياف الشبكي الثابت وكاشف المصفوفة',
    nameEn: 'Fixed Grating NIR Spectrograph & Array Detector',
    roleAr:
      'يحلل الحزمة العابرة للوقود عبر شبكة حيود ثابتة بدون أجزاء متحركة ثم يحوّلها إلى أرقام الأوكتان RON/MON والسيتان CN.',
    roleEn:
      'No-moving-parts fixed holographic grating disperses fuel transmittance onto an array detector computing RON, MON, and Cetane instantly.',
    specsAr: 'شبكة ثابتة بدون حركة • مقاومة اهتزاز • RON / MON / CN',
    specsEn: 'Fixed Grating • Vibration-Proof • Instant Octane/Cetane',
    accentHex: '#0D9488',
    explodeOffset: [0.50, 0.36, 0.06],
  },
  oct_industrial_display: {
    id: 'oct_industrial_display',
    nameAr: 'شاشة العرض الصناعية ومؤشرات المواصفات (RON / MON / CN)',
    nameEn: 'Industrial Display — RON / MON / CN',
    roleAr:
      'تعرض نتائج رقم الأوكتان البحثي RON والأوكتان الحركي MON ورقم السيتان للديزل CN بشكل واضح قابل للقراءة في الإضاءة القوية.',
    roleEn:
      'High-brightness ruggedized screen displaying RON 95.4, MON 85.2, and Cetane CN 54.0 readouts readable even outdoors.',
    specsAr: 'سطوع عالٍ • قراءة RON/MON/CN • أزرار محكمة بالقفازات',
    specsEn: 'Sunlight Readable • RON/MON/CN • Glove-Friendly Keys',
    accentHex: '#0284C7',
    explodeOffset: [0, 0.04, 0.56],
  },
};

export const cameraPreset: Instrument3DCameraPreset = {
  viewDirection: [1.98, 1.16, 2.86],
  fovDeg: 36,
  targetHeightFill: 0.66,
  usableHeightMarginFactor: 0.94,
  targetWidthFill: 0.86,
};

export function build(): Instrument3DAssembly {
  const root = new THREE.Group();
  root.name = 'generic_octane_cetane_analyzer_procedural';
  const handles: Instrument3DPartHandle[] = [];
  const mats = createNirMaterials();

  const gunmetalMat = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.42, metalness: 0.42 });
  const footH = 0.04;

  // 1. RUGGEDIZED INDUSTRIAL CHASSIS & 4 CORNER BUMPERS (FIXED)
  const chassis = new THREE.Group();
  [
    [-0.54, -0.36],
    [0.54, -0.36],
    [-0.54, 0.36],
    [0.54, 0.36],
  ].forEach(([fx, fz]) => {
    const f = new THREE.Mesh(new THREE.CylinderGeometry(0.058, 0.066, footH, 12), mats.rubber);
    f.position.set(fx, footH / 2, fz);
    chassis.add(f);
  });

  const mainBox = new THREE.Mesh(new THREE.BoxGeometry(1.26, 0.56, 0.90), gunmetalMat);
  mainBox.position.set(0, footH + 0.28, 0);
  const topPlate = new THREE.Mesh(new THREE.BoxGeometry(1.22, 0.04, 0.86), mats.navy);
  topPlate.position.set(0, footH + 0.57, 0);
  const amberStripe = new THREE.Mesh(new THREE.BoxGeometry(1.30, 0.04, 0.92), mats.amber);
  amberStripe.position.set(0, footH + 0.14, 0);

  // 4 chunky industrial rubber corner bumpers
  const bumperGeo = new THREE.BoxGeometry(0.14, 0.60, 0.14);
  [
    [-0.62, -0.43],
    [0.62, -0.43],
    [-0.62, 0.43],
    [0.62, 0.43],
  ].forEach(([bx, bz]) => {
    const b = new THREE.Mesh(bumperGeo, mats.rubber);
    b.position.set(bx, footH + 0.30, bz);
    chassis.add(b);
  });

  chassis.add(mainBox, topPlate, amberStripe);
  registerInstrumentPart(root, chassis, partsMeta.oct_rugged_chassis, handles);

  // 2. LIGHT-TIGHT TOP SAMPLE VIAL COVER (+Y, +Z)
  const coverGroup = new THREE.Group();
  const lid = new THREE.Mesh(new THREE.CylinderGeometry(0.20, 0.22, 0.09, 20), mats.navy);
  lid.position.set(0, footH + 0.68, -0.06);
  const lidGrip = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.04, 0.08), mats.amber);
  lidGrip.position.set(0, footH + 0.74, -0.06);
  coverGroup.add(lid, lidGrip);
  registerInstrumentPart(root, coverGroup, partsMeta.oct_vial_cover, handles);

  // 3. OPTICAL FUEL VIAL & CELL HOLDER (+Y)
  const vialGroup = new THREE.Group();
  const holder = new THREE.Mesh(new THREE.CylinderGeometry(0.145, 0.15, 0.12, 18), mats.navy);
  holder.position.set(0, footH + 0.59, -0.06);
  const vial = new THREE.Mesh(new THREE.CylinderGeometry(0.088, 0.088, 0.22, 18), mats.glass);
  vial.position.set(0, footH + 0.66, -0.06);
  const fuel = new THREE.Mesh(
    new THREE.CylinderGeometry(0.08, 0.08, 0.13, 16),
    new THREE.MeshStandardMaterial({
      color: 0xf59e0b,
      transparent: true,
      opacity: 0.58,
      roughness: 0.12,
      depthWrite: false,
    })
  );
  fuel.position.set(0, footH + 0.63, -0.06);
  const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.045, 14), mats.teal);
  cap.position.set(0, footH + 0.79, -0.06);
  vialGroup.add(holder, vial, fuel, cap);
  registerInstrumentPart(root, vialGroup, partsMeta.oct_fuel_vial, handles);

  // 4. DUAL TUNGSTEN-NIR LAMP & FIBER OPTICS (-X, +Y) — shared helper
  const srcGroup = createNirLightSourceModule(mats, -0.36, footH + 0.34, -0.06, true);
  registerInstrumentPart(root, srcGroup, partsMeta.oct_dual_source, handles);

  // 5. FIXED GRATING SPECTROGRAPH & ARRAY DETECTOR (+X, +Y) — shared helper
  const detGroup = createNirDetectorModule(mats, mats.amber, 0.34, footH + 0.34, -0.06, true);
  registerInstrumentPart(root, detGroup, partsMeta.oct_grating_detector, handles);

  // 6. INDUSTRIAL DISPLAY — RON / MON / CN (+Z)
  const scrPivot = new THREE.Group();
  scrPivot.position.set(0, footH + 0.34, 0.48);
  scrPivot.rotation.x = -0.22;
  const scrFrame = new THREE.Mesh(new THREE.BoxGeometry(0.94, 0.36, 0.05), mats.navy);
  const scrFace = new THREE.Mesh(
    new THREE.PlaneGeometry(0.80, 0.28),
    new THREE.MeshBasicMaterial({
      map: createNirDisplayTexture({
        header: 'OCTANE / CETANE • NIR',
        primary: 'RON 95.4',
        secondary: 'MON 85.2  •  CN 54.0',
        footer: 'ASTM D2699/D613 CORRELATED',
        accentHex: '#f59e0b',
        drawSpectrum: false,
      }),
    })
  );
  scrFace.position.set(0, 0, 0.028);
  scrPivot.add(scrFrame, scrFace);
  registerInstrumentPart(root, scrPivot, partsMeta.oct_industrial_display, handles);

  root.updateMatrixWorld(true);
  const boundingBox = new THREE.Box3().setFromObject(root);
  const triangleCount = countObjectTriangles(root);

  return { root, parts: handles, source: 'procedural', triangleCount, boundingBox };
}
