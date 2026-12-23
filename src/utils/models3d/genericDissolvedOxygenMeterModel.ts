import * as THREE from 'three';
import type {
  Instrument3DAssembly,
  Instrument3DCameraPreset,
  Instrument3DPartHandle,
  Instrument3DPartMetadata,
} from '../../types/instrument3DModel';
import { countObjectTriangles, registerInstrumentPart } from '../instrument3DGlbLoader';
import {
  createBenchMeterConsole,
  createBenchMeterMaterials,
  createElectrodeArmGroup,
} from './BenchMeterBaseHelper';

export const partsMeta: Record<string, Instrument3DPartMetadata> = {
  do_console_display: {
    id: 'do_console_display',
    nameAr: 'الهيكل الرئيسي وشاشة العرض (mg/L & %Sat)',
    nameEn: 'LDO Meter Console & Display',
    roleAr:
      'يعالج إشارات التلألؤ الضوئي (LDO) لقياس الأكسجين المذاب بوحدتَي mg/L و %Sat دون الحاجة لاستهلاك الأكسجين أو استبدال محاليل التعبئة.',
    roleEn:
      'Processes optical luminescence decay signals into drift-free dissolved oxygen readings (mg/L and %Sat) with zero electrolyte maintenance.',
    specsAr: 'تقنية Optical LDO • عرض mg/L و %Sat • فحوص BOD',
    specsEn: 'Optical LDO Tech • mg/L & %Sat • BOD Ready',
    accentHex: '#0D9488',
    explodeOffset: [0, 0, 0],
  },
  do_arm_cable: {
    id: 'do_arm_cable',
    nameAr: 'ذراع الحامل والكابل المصفّح',
    nameEn: 'Articulated Arm & Probe Cable',
    roleAr:
      'يثبّت مسبار LDO البصري فوق عنق زجاجة BOD بدقة ويدعم الكابل الرقمي المصفّح المقاوم للرطوبة.',
    roleEn:
      'Positions the optical LDO probe squarely into the BOD bottle throat while relieving strain on the ruggedized digital cable.',
    specsAr: 'كابل رقمي مصفّح • تثبيت محوري • مقاوم للرطوبة',
    specsEn: 'Armored Digital Cable • Axial Holder • Splash-Proof',
    accentHex: '#64748B',
    explodeOffset: [0.56, 0.44, 0.04],
  },
  do_probe_stirrer: {
    id: 'do_probe_stirrer',
    nameAr: 'جسم مسبار الأكسجين البصري ومحرك التقليب المدمج',
    nameEn: 'Optical LDO Probe Body & Stirring Collar',
    roleAr:
      'يحتضن باعث الضوء الأزرق والكاشف الضوئي ومحرّك تقليب ميكروي لضمان تجديد العينة أمام غطاء الاستشعار داخل زجاجة BOD.',
    roleEn:
      'Houses blue excitation LEDs, photodiode optics, and an integrated BOD stirring collar keeping liquid flowing smoothly past the sensor.',
    specsAr: 'باعث LED أزرق • محرك تقليب BOD • جسم فيروزي/أسود',
    specsEn: 'Blue LED Optics • BOD Stir Collar • Sealed Body',
    accentHex: '#0C4A6E',
    explodeOffset: [0, 0.54, 0.24],
  },
  do_sensor_cap: {
    id: 'do_sensor_cap',
    nameAr: 'غطاء الاستشعار الضوئي المستبدَل',
    nameEn: 'Luminescent Optical Sensor Cap',
    roleAr:
      'غطاء قابل للاستبدال مطلي بطبقة متلألئة (Luminophore) تتغير مدة وميضها تبعاً لتركيز جزيئات الأكسجين المذاب.',
    roleEn:
      'Replaceable snap-on cap coated with a luminescent dye whose cyan-green fluorescence lifetime quenches proportionally to dissolved O₂.',
    specsAr: 'غطاء متلألئ قابل للتبديل • معايرة بالمصنع • نقطة استشعار مضيئة',
    specsEn: 'Replaceable Sensor Cap • Factory Cal • Glowing Spot',
    accentHex: '#2DD4BF',
    explodeOffset: [0, 0.30, 0.62],
  },
  do_bod_bottle: {
    id: 'do_bod_bottle',
    nameAr: 'زجاجة BOD الزجاجية بغطاء المحول',
    nameEn: 'Glass BOD Bottle & Collar Adapter',
    roleAr:
      'زجاجة فحص الطلب البيوكيميائي للأكسجين (300 mL) ذات عنق متسع مانع لاحتجاز الفقاعات مع محوّل إحكام لاستقرار المسبار.',
    roleEn:
      'Standard 300 mL flared-neck BOD incubation bottle designed to seal out air bubbles while seating the LDO collar adapter snugly.',
    specsAr: 'زجاجة BOD سعة 300 mL • عنق متسع • محول إحكام',
    specsEn: '300 mL BOD Bottle • Flared Neck • Seal Adapter',
    accentHex: '#38BDF8',
    explodeOffset: [-0.42, 0.06, 0.58],
  },
};

export const cameraPreset: Instrument3DCameraPreset = {
  viewDirection: [1.96, 1.06, 2.98],
  fovDeg: 36,
  targetHeightFill: 0.66,
  usableHeightMarginFactor: 0.94,
  targetWidthFill: 0.86,
};

export function build(): Instrument3DAssembly {
  const root = new THREE.Group();
  root.name = 'generic_dissolved_oxygen_meter_procedural';
  const handles: Instrument3DPartHandle[] = [];
  const mats = createBenchMeterMaterials();

  // 1. DEEP MARINE-BLUE & TEAL CONSOLE (FIXED)
  registerInstrumentPart(
    root,
    createBenchMeterConsole(mats, mats.marine, mats.teal, {
      title: 'OPTICAL LDO / BOD METER',
      reading: '8.42 mg/L',
      subtitle: '98.4 %Sat • 20.0 °C BOD₅',
      accentHex: '#2dd4bf',
    }),
    partsMeta.do_console_display,
    handles
  );

  // 2. ARTICULATED ARM & ARMORED CABLE (+X, +Y)
  registerInstrumentPart(root, createElectrodeArmGroup(mats, mats.teal, false), partsMeta.do_arm_cable, handles);

  // 3. OPTICAL LDO PROBE BODY & STIRRING COLLAR (+Y, +Z)
  const probeGroup = new THREE.Group();
  const body = new THREE.Mesh(new THREE.CylinderGeometry(0.044, 0.044, 0.42, 16), mats.navy);
  body.position.set(0.60, 0.68, 0.10);
  const collar = new THREE.Mesh(new THREE.CylinderGeometry(0.068, 0.064, 0.08, 16), mats.teal);
  collar.position.set(0.60, 0.56, 0.10);
  probeGroup.add(body, collar);
  registerInstrumentPart(root, probeGroup, partsMeta.do_probe_stirrer, handles);

  // 4. REPLACEABLE LUMINESCENT SENSOR CAP (+Y, +Z) — subtle cyan-green emissive (NO Bloom)
  const capGroup = new THREE.Group();
  const capBody = new THREE.Mesh(new THREE.CylinderGeometry(0.046, 0.046, 0.072, 16), mats.marine);
  capBody.position.set(0.60, 0.44, 0.10);
  const glowDot = new THREE.Mesh(
    new THREE.CylinderGeometry(0.032, 0.032, 0.02, 14),
    new THREE.MeshStandardMaterial({
      color: 0x2dd4bf,
      emissive: 0x0d9488,
      emissiveIntensity: 0.95,
      roughness: 0.16,
    })
  );
  glowDot.position.set(0.60, 0.402, 0.10);
  capGroup.add(capBody, glowDot);
  registerInstrumentPart(root, capGroup, partsMeta.do_sensor_cap, handles);

  // 5. CLASSIC FLARED-NECK GLASS BOD BOTTLE & ADAPTER (-X, +Z)
  const bodGroup = new THREE.Group();
  const bx = 0.60;
  const bz = 0.10;
  const bBody = new THREE.Mesh(new THREE.CylinderGeometry(0.165, 0.165, 0.28, 22), mats.glass);
  bBody.position.set(bx, 0.26, bz);
  const bShoulder = new THREE.Mesh(new THREE.CylinderGeometry(0.068, 0.165, 0.10, 22), mats.glass);
  bShoulder.position.set(bx, 0.45, bz);
  const bNeck = new THREE.Mesh(new THREE.CylinderGeometry(0.068, 0.068, 0.09, 18), mats.glass);
  bNeck.position.set(bx, 0.54, bz);
  const bFlare = new THREE.Mesh(new THREE.CylinderGeometry(0.095, 0.072, 0.045, 18), mats.glass);
  bFlare.position.set(bx, 0.59, bz);
  const water = new THREE.Mesh(
    new THREE.CylinderGeometry(0.152, 0.152, 0.22, 20),
    new THREE.MeshStandardMaterial({ color: 0x0284c7, transparent: true, opacity: 0.36, roughness: 0.12, depthWrite: false })
  );
  water.position.set(bx, 0.24, bz);
  bodGroup.add(bBody, bShoulder, bNeck, bFlare, water);
  registerInstrumentPart(root, bodGroup, partsMeta.do_bod_bottle, handles);

  root.updateMatrixWorld(true);
  const boundingBox = new THREE.Box3().setFromObject(root);
  const triangleCount = countObjectTriangles(root);

  return { root, parts: handles, source: 'procedural', triangleCount, boundingBox };
}
