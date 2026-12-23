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
  nirf_housing_bench: {
    id: 'nirf_housing_bench',
    nameAr: 'الهيكل الخارجي والمقعد البصري المحكم',
    nameEn: 'Sealed Analyzer Housing & Optical Base',
    roleAr:
      'يعزل المكونات البصرية الدقيقة داخل حجرة محكمة ضد الغبار والرطوبة لتشغيل موثوق في مختبرات ومطاحن الأغذية والأعلاف.',
    roleEn:
      'Seals precision interferometer optics inside a smooth dust-tight benchtop chassis engineered for food and feed QC labs.',
    specsAr: 'معيار ISO 12099 • نطاق 800–2500 nm • حماية ضد الغبار',
    specsEn: 'ISO 12099 • 800–2500 nm FT-NIR • Sealed Bench',
    accentHex: '#0D9488',
    explodeOffset: [0, 0, 0],
  },
  nirf_sample_cup: {
    id: 'nirf_sample_cup',
    nameAr: 'كوب العينة الدوّار مع عينة الحبوب والدقيق',
    nameEn: 'Rotating Quartz Sample Cup & Food Matrix',
    roleAr:
      'يحتضن عينات الحبوب أو الدقيق أو الألبان المسحوقة فوق قاعدة كوارتز نقية للحصول على قراءة طيفية تمثيلية دون تدمير العينة.',
    roleEn:
      'Holds grain, flour, or dairy powder over an optical quartz base so rotation averages spatial heterogeneity non-destructively.',
    specsAr: 'قاعدة كوارتز دائرية • تحليل غير متلف • تعبئة سريعة',
    specsEn: 'Quartz Window Cup • Non-Destructive • Bulk Averaging',
    accentHex: '#F59E0B',
    explodeOffset: [0, 0.56, 0.16],
  },
  nirf_spinner_stage: {
    id: 'nirf_spinner_stage',
    nameAr: 'منصة التدوير المغناطيسية ونافذة الياقوت',
    nameEn: 'Sample Spinner Stage & Sapphire Window',
    roleAr:
      'تدوّر كوب العينة بهدوء فوق نافذة ياقوت مقاومة للخدش تسمح بمرور الأشعة تحت الحمراء القريبة واستقبال الضوء المنعكس بدقة.',
    roleEn:
      'Magnetic spinner deck rotates the cup across a scratch-proof sapphire window transmitting incident and diffuse-reflectance NIR light.',
    specsAr: 'نافذة ياقوت صناعي • تدوير مغناطيسي صامت • معايرة تلقائية',
    specsEn: 'Sapphire Window • Magnetic Spinner • Auto Reference',
    accentHex: '#38BDF8',
    explodeOffset: [0, 0.04, 0.50],
  },
  nirf_interferometer_source: {
    id: 'nirf_interferometer_source',
    nameAr: 'مقياس التداخل FT-NIR ومصدر الهالوجين',
    nameEn: 'FT-NIR Interferometer & Light Source',
    roleAr:
      'يولّد حزمة الأشعة تحت الحمراء القريبة ويفصلها تداخلياً للحصول على دقة طول موجي فائقة واستقرار طويل الأمد بين المعايرات.',
    roleEn:
      'Pairs a stabilized halogen NIR lamp with a Michelson interferometer for high wavenumber accuracy and seamless calibration transfer.',
    specsAr: 'مقياس تداخل Michelson • مصدر هالوجين • استقرار عالٍ',
    specsEn: 'Michelson FT-NIR • Halogen Lamp • Long-Term Stability',
    accentHex: '#D97706',
    explodeOffset: [-0.48, 0.40, 0.04],
  },
  nirf_ingaas_detector: {
    id: 'nirf_ingaas_detector',
    nameAr: 'كاشف InGaAs المبرّد ولوحة المعالجة',
    nameEn: 'InGaAs Detector Module & Electronics',
    roleAr:
      'يلتقط الطيف المنعكس عبر حساس InGaAs عالي الحساسية ويطبّق نماذج المعايرة الكيميائية لحساب الرطوبة والبروتين والدهن خلال ثوانٍ.',
    roleEn:
      'Thermoelectrically cooled InGaAs photodiode captures reflectance spectra to predict moisture, protein, and fat in seconds.',
    specsAr: 'كاشف InGaAs • قياس < 20 ثانية • نماذج PLS مدمجة',
    specsEn: 'Cooled InGaAs • < 20 s Scan • Built-In PLS Models',
    accentHex: '#14B8A6',
    explodeOffset: [0.48, 0.40, 0.04],
  },
  nirf_touchscreen: {
    id: 'nirf_touchscreen',
    nameAr: 'الشاشة الأمامية التفاعلية (الرطوبة / البروتين / الدهن)',
    nameEn: 'Front Calibration Touchscreen',
    roleAr:
      'تعرض نتائج التحليل الفورية والطيف المنعكس وتنبيهات مطابقة الجودة مع اختيار سريع لمصفوفة المنتج الغذائي.',
    roleEn:
      'Displays simultaneous %Moisture, %Protein, %Fat predictions, live reflectance spectra, and one-touch product calibration presets.',
    specsAr: 'نسب فورية • عرض طيف NIR • تتبع دفعات',
    specsEn: 'Instant Composition • Live Spectrum • Product Presets',
    accentHex: '#0284C7',
    explodeOffset: [0.22, 0.06, 0.54],
  },
};

export const cameraPreset: Instrument3DCameraPreset = {
  viewDirection: [1.95, 1.20, 2.85],
  fovDeg: 36,
  targetHeightFill: 0.66,
  usableHeightMarginFactor: 0.94,
  targetWidthFill: 0.86,
};

export function build(): Instrument3DAssembly {
  const root = new THREE.Group();
  root.name = 'generic_nir_food_analyzer_procedural';
  const handles: Instrument3DPartHandle[] = [];
  const mats = createNirMaterials();

  const footH = 0.04;

  // 1. SEALED SMOOTH FOOD ANALYZER HOUSING (FIXED)
  const housing = new THREE.Group();
  [
    [-0.50, -0.34],
    [0.50, -0.34],
    [-0.50, 0.34],
    [0.50, 0.34],
  ].forEach(([fx, fz]) => {
    const f = new THREE.Mesh(new THREE.CylinderGeometry(0.054, 0.062, footH, 12), mats.rubber);
    f.position.set(fx, footH / 2, fz);
    housing.add(f);
  });

  const mainBody = new THREE.Mesh(new THREE.BoxGeometry(1.26, 0.50, 0.90), mats.body);
  mainBody.position.set(0, footH + 0.25, -0.02);
  // Smooth rounded front shoulder bar for modern food-lab silhouette
  const frontCurve = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 1.26, 18), mats.body);
  frontCurve.rotation.z = Math.PI / 2;
  frontCurve.position.set(0, footH + 0.36, 0.36);
  const navyPlinth = new THREE.Mesh(new THREE.BoxGeometry(1.28, 0.10, 0.92), mats.navy);
  navyPlinth.position.set(0, footH + 0.05, 0);
  const tealRibbon = new THREE.Mesh(new THREE.BoxGeometry(1.30, 0.032, 0.94), mats.teal);
  tealRibbon.position.set(0, footH + 0.49, -0.02);

  housing.add(mainBody, frontCurve, navyPlinth, tealRibbon);
  registerInstrumentPart(root, housing, partsMeta.nirf_housing_bench, handles);

  // 2. ROTATING QUARTZ SAMPLE CUP & GOLDEN GRAIN/FLOUR MATRIX (+Y, +Z)
  const cupGroup = new THREE.Group();
  const cupWall = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, 0.16, 26, 1, true), mats.glass);
  cupWall.position.set(-0.08, footH + 0.64, -0.06);
  const cupRing = new THREE.Mesh(new THREE.TorusGeometry(0.24, 0.012, 8, 28), mats.steel);
  cupRing.rotation.x = Math.PI / 2;
  cupRing.position.set(-0.08, footH + 0.72, -0.06);
  const grainFill = new THREE.Mesh(
    new THREE.CylinderGeometry(0.228, 0.228, 0.11, 24),
    new THREE.MeshStandardMaterial({ color: 0xebd399, roughness: 0.88, metalness: 0.02 })
  );
  grainFill.position.set(-0.08, footH + 0.62, -0.06);
  const cupLid = new THREE.Mesh(
    new THREE.CylinderGeometry(0.25, 0.25, 0.026, 24),
    new THREE.MeshStandardMaterial({ color: 0x0d9488, transparent: true, opacity: 0.42, roughness: 0.12 })
  );
  cupLid.position.set(-0.08, footH + 0.735, -0.06);
  cupGroup.add(cupWall, cupRing, grainFill, cupLid);
  registerInstrumentPart(root, cupGroup, partsMeta.nirf_sample_cup, handles);

  // 3. MAGNETIC SPINNER STAGE & SAPPHIRE WINDOW (+Z)
  const stageGroup = new THREE.Group();
  const spinnerRing = new THREE.Mesh(new THREE.CylinderGeometry(0.275, 0.29, 0.045, 26), mats.navy);
  spinnerRing.position.set(-0.08, footH + 0.53, -0.06);
  const sapphire = new THREE.Mesh(
    new THREE.CylinderGeometry(0.16, 0.16, 0.022, 22),
    new THREE.MeshStandardMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.56, roughness: 0.08 })
  );
  sapphire.position.set(-0.08, footH + 0.556, -0.06);
  stageGroup.add(spinnerRing, sapphire);
  registerInstrumentPart(root, stageGroup, partsMeta.nirf_spinner_stage, handles);

  // 4. FT-NIR INTERFEROMETER & HALOGEN SOURCE (-X, +Y) — shared helper
  const srcGroup = createNirLightSourceModule(mats, -0.36, footH + 0.30, -0.06, false);
  registerInstrumentPart(root, srcGroup, partsMeta.nirf_interferometer_source, handles);

  // 5. COOLED InGaAs DETECTOR MODULE (+X, +Y) — shared helper
  const detGroup = createNirDetectorModule(mats, mats.teal, 0.24, footH + 0.30, -0.06, false);
  registerInstrumentPart(root, detGroup, partsMeta.nirf_ingaas_detector, handles);

  // 6. FRONT CALIBRATION TOUCHSCREEN (+X, +Z)
  const scrPivot = new THREE.Group();
  scrPivot.position.set(0.06, footH + 0.32, 0.45);
  scrPivot.rotation.x = -0.38;
  const scrFrame = new THREE.Mesh(new THREE.BoxGeometry(0.84, 0.34, 0.05), mats.navy);
  const scrFace = new THREE.Mesh(
    new THREE.PlaneGeometry(0.74, 0.27),
    new THREE.MeshBasicMaterial({
      map: createNirDisplayTexture({
        header: 'FT-NIR FOOD • ISO 12099',
        primary: 'PRO 11.8%',
        secondary: 'MOIST 12.4%  •  FAT 2.1%',
        footer: 'SCAN OK • WHEAT FLOUR PLS-4',
        accentHex: '#14b8a6',
        drawSpectrum: true,
      }),
    })
  );
  scrFace.position.set(0, 0, 0.028);
  scrPivot.add(scrFrame, scrFace);
  registerInstrumentPart(root, scrPivot, partsMeta.nirf_touchscreen, handles);

  root.updateMatrixWorld(true);
  const boundingBox = new THREE.Box3().setFromObject(root);
  const triangleCount = countObjectTriangles(root);

  return { root, parts: handles, source: 'procedural', triangleCount, boundingBox };
}
