import * as THREE from 'three';
import type {
  Instrument3DAssembly,
  Instrument3DCameraPreset,
  Instrument3DPartHandle,
  Instrument3DPartMetadata,
} from '../../types/instrument3DModel';
import { countObjectTriangles, registerInstrumentPart } from '../instrument3DGlbLoader';

export const partsMeta: Record<string, Instrument3DPartMetadata> = {
  dr_main_chassis: {
    id: 'dr_main_chassis',
    nameAr: 'الهيكل الرئيسي ووحدة التكييف الحراري Peltier',
    nameEn: 'Main Chassis & Peltier Thermostat',
    roleAr:
      'هيكل مكتبي مدمج يجمع وحدتي قياس الكثافة والانكسار مع مبادل حراري Peltier يحافظ على ثبات العينة عند 20.00 °C بدقة عالية.',
    roleEn:
      'Compact dual-modality benchtop chassis incorporating a precision Peltier thermostat locking sample cells at 20.00 °C.',
    specsAr: 'ثبات حراري ±0.01 °C • وحدة Peltier مزدوجة • تصميم مدمج',
    specsEn: '±0.01 °C Peltier • Dual-Cell Platform • Compact Frame',
    accentHex: '#1E293B',
    explodeOffset: [0, 0, 0],
  },
  dr_utube_cell: {
    id: 'dr_utube_cell',
    nameAr: 'خلية الأنبوب الزجاجي المهتز U-Tube ونافذة الفحص',
    nameEn: 'Oscillating U-Tube Cell & Inspection Window',
    roleAr:
      'قلب قياس الكثافة: أنبوب زجاجي بشكل حرف U يُهتز كهرومغناطيسياً وتقاس تغيرات تردده لحساب الكثافة حتى 0.0001 g/cm³، مع نافذة لكشف الفقاعات.',
    roleEn:
      'Electromagnetically excited borosilicate oscillating U-tube whose resonant frequency yields liquid density, paired with a bubble-check window.',
    specsAr: 'دقة 0.0001 g/cm³ • نافذة كشف فقاعات • زجاج بوروسيليكات',
    specsEn: '0.0001 g/cm³ Accuracy • Bubble Window • Oscillating U-Tube',
    accentHex: '#06B6D4',
    explodeOffset: [-0.36, 0.08, 0.30],
  },
  dr_sapphire_prism: {
    id: 'dr_sapphire_prism',
    nameAr: 'منصة منشور الانكسار الياقوتي وغطاء الكبس العلوي',
    nameEn: 'Sapphire Prism Stage & Press Cover',
    roleAr:
      'منصة مسطّحة سهلة التنظيف يتوسطها منشور ياقوت مقاوم للخدش والتآكل، ويحكم الغطاء المفصلي الضغط لمنع التبخر وحجب الضوء الشارد.',
    roleEn:
      'Scratch-proof sapphire measuring prism stage sealed by a hinged thermal press cover to prevent evaporation and ambient light interference.',
    specsAr: 'منشور ياقوت اصطناعي • غطاء مفصلي مانع للتبخّر • سهل المسح',
    specsEn: 'Sapphire Prism • Hinged Press Cover • Easy Clean Stage',
    accentHex: '#0D9488',
    explodeOffset: [0.34, 0.28, 0.04],
  },
  dr_led_ccd_optics: {
    id: 'dr_led_ccd_optics',
    nameAr: 'وحدة مصدر LED وكاشف مصفوفة CCD',
    nameEn: 'LED Light Source & CCD Array Detector',
    roleAr:
      'يسقط مصدر LED أحادي الطول الموجي (589.3 nm D-Line) شعاعاً على سطح المنشور ويحدد كاشف CCD الخطي زاوية الانعكاس الكلي الحرجة لحساب nD.',
    roleEn:
      'Narrow-band 589.3 nm LED illuminator reflecting off the sample interface onto a linear CCD array reading critical angle for nD index.',
    specsAr: 'طول موجي 589.3 nm • كاشف CCD خطي • دقة ±0.00004 nD',
    specsEn: '589.3 nm D-Line LED • Linear CCD • ±0.00004 nD',
    accentHex: '#38BDF8',
    explodeOffset: [0.36, 0.06, 0.32],
  },
  dr_sipper_drain: {
    id: 'dr_sipper_drain',
    nameAr: 'مضخة/ذراع سحب العينات وخزان التصريف',
    nameEn: 'Peristaltic Sipper Tubing & Drain Bottle',
    roleAr:
      'نظام حقن وسحب آلي للعينة عبر أنبوب مرن شفاف نحو خلية U-Tube مع تصريف نظيف للفضلات داخل زجاجة جمع جانبية.',
    roleEn:
      'Peristaltic sample sipper drawing liquid through clear tubing into the oscillating cell before purging waste to a side drain bottle.',
    specsAr: 'سحب متواصل/حقنة • أنبوب PTFE شفاف • قارورة تصريف',
    specsEn: 'Automated Sipper • Clear PTFE Tubing • Waste Bottle',
    accentHex: '#F59E0B',
    explodeOffset: [-0.36, 0.30, 0.0],
  },
  dr_touchscreen: {
    id: 'dr_touchscreen',
    nameAr: 'شاشة العرض التفاعلية الأمامية (Density & nD)',
    nameEn: 'Touchscreen — Density & nD',
    roleAr:
      'واجهة لمس أمامية مائلة تعرض الكثافة (1.0023 g/cm³) ومعامل الانكسار (nD 1.3330) ودرجة الحرارة المتوازنة في وقت واحد.',
    roleEn:
      'Angled capacitive touchscreen simultaneously displaying liquid density (1.0023 g/cm³), refractive index (nD 1.3330), and cell temperature.',
    specsAr: '1.0023 g/cm³ • nD 1.3330 • سجل نتائج 21 CFR',
    specsEn: '1.0023 g/cm³ • nD 1.3330 • Dual Readout UI',
    accentHex: '#0284C7',
    explodeOffset: [0, 0.06, 0.42],
  },
};

export const cameraPreset: Instrument3DCameraPreset = {
  viewDirection: [1.80, 1.12, 2.9],
  fovDeg: 36,
  targetHeightFill: 0.65,
  usableHeightMarginFactor: 0.94,
  targetWidthFill: 0.86,
};

function createDensityRefractoScreenTexture(): THREE.CanvasTexture {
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

    ctx.fillStyle = '#06b6d4';
    ctx.fillRect(20, 22, 10, 148);

    ctx.fillStyle = '#94a3b8';
    ctx.font = 'bold 17px ui-monospace, monospace';
    ctx.fillText('DENSITY (U-TUBE)', 46, 46);
    ctx.fillText('REFRACTIVE INDEX', 278, 46);

    ctx.fillStyle = '#38bdf8';
    ctx.font = 'bold 46px ui-monospace, monospace';
    ctx.fillText('1.0023', 46, 106);
    ctx.font = 'bold 19px ui-monospace, monospace';
    ctx.fillStyle = '#2dd4bf';
    ctx.fillText('g/cm³', 46, 134);

    ctx.fillStyle = '#f8fafc';
    ctx.font = 'bold 46px ui-monospace, monospace';
    ctx.fillText('1.3330', 278, 106);
    ctx.font = 'bold 19px ui-monospace, monospace';
    ctx.fillStyle = '#fbbf24';
    ctx.fillText('nD @ 20.00 °C', 278, 134);

    ctx.fillStyle = '#10b981';
    ctx.font = 'bold 16px ui-monospace, monospace';
    ctx.fillText('● PELTIER LOCKED   •   NO BUBBLES   •   589.3 nm', 46, 166);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  return tex;
}

export function build(): Instrument3DAssembly {
  const root = new THREE.Group();
  root.name = 'generic_density_refractometer_procedural';
  const handles: Instrument3DPartHandle[] = [];

  const bodyWhite = new THREE.MeshStandardMaterial({ color: 0xeef3f8, roughness: 0.34, metalness: 0.12 });
  const navyMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.42, metalness: 0.3 });
  const slateMat = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.46, metalness: 0.36 });
  const steelMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.18, metalness: 0.88 });
  const tealMat = new THREE.MeshStandardMaterial({ color: 0x0d9488, roughness: 0.28, metalness: 0.24 });
  const cyanMat = new THREE.MeshStandardMaterial({ color: 0x06b6d4, roughness: 0.28, metalness: 0.22 });
  const sapphireMat = new THREE.MeshStandardMaterial({ color: 0x38bdf8, roughness: 0.08, metalness: 0.32 });
  const amberMat = new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.3, metalness: 0.2 });
  const rubberMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.9 });
  const glassMat = new THREE.MeshStandardMaterial({
    color: 0xdbeafe,
    transparent: true,
    opacity: 0.48,
    roughness: 0.08,
    depthWrite: false,
  });
  const tubeMat = new THREE.MeshStandardMaterial({
    color: 0xe0f2fe,
    transparent: true,
    opacity: 0.68,
    roughness: 0.2,
    depthWrite: false,
  });

  const footH = 0.036;

  // 1. MAIN CHASSIS & PELTIER THERMOSTAT (FIXED)
  const chassis = new THREE.Group();
  [
    [-0.50, -0.32],
    [0.50, -0.32],
    [-0.50, 0.32],
    [0.50, 0.32],
  ].forEach(([fx, fz]) => {
    const f = new THREE.Mesh(new THREE.CylinderGeometry(0.048, 0.056, footH, 12), rubberMat);
    f.position.set(fx, footH / 2, fz);
    chassis.add(f);
  });

  const skirt = new THREE.Mesh(new THREE.BoxGeometry(1.22, 0.085, 0.80), navyMat);
  skirt.position.set(0, footH + 0.0425, 0);
  const deck = new THREE.Mesh(new THREE.BoxGeometry(1.20, 0.30, 0.78), bodyWhite);
  deck.position.set(0, footH + 0.235, 0);
  const tealBand = new THREE.Mesh(new THREE.BoxGeometry(1.22, 0.026, 0.80), tealMat);
  tealBand.position.set(0, footH + 0.37, 0);

  // Subtle Peltier finned radiator peeking on rear
  const peltierBlock = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.16, 0.08), slateMat);
  peltierBlock.position.set(0, footH + 0.22, -0.42);

  chassis.add(skirt, deck, tealBand, peltierBlock);
  registerInstrumentPart(root, chassis, partsMeta.dr_main_chassis, handles);

  // 2. OSCILLATING U-TUBE CELL & INSPECTION WINDOW (-X, +Z)
  const uGroup = new THREE.Group();
  const uX = -0.30;
  const uY = footH + 0.42;

  const uFrame = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.12, 0.32), navyMat);
  uFrame.position.set(uX, uY + 0.02, -0.02);
  const uWindow = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.036, 0.26), glassMat);
  uWindow.position.set(uX, uY + 0.085, -0.02);

  // Clear U-tube glass loop inside inspection window
  const uCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(uX - 0.10, uY + 0.06, -0.10),
    new THREE.Vector3(uX - 0.08, uY + 0.06, 0.06),
    new THREE.Vector3(uX, uY + 0.06, 0.09),
    new THREE.Vector3(uX + 0.08, uY + 0.06, 0.06),
    new THREE.Vector3(uX + 0.10, uY + 0.06, -0.10),
  ]);
  const uTube = new THREE.Mesh(new THREE.TubeGeometry(uCurve, 18, 0.015, 8, false), sapphireMat);

  // Front sample syringe Luer port
  const luerPort = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.028, 0.075, 12), steelMat);
  luerPort.rotation.x = Math.PI / 2;
  luerPort.position.set(uX, footH + 0.30, 0.41);

  uGroup.add(uFrame, uWindow, uTube, luerPort);
  registerInstrumentPart(root, uGroup, partsMeta.dr_utube_cell, handles);

  // 3. SAPPHIRE PRISM STAGE & PRESS COVER (+X, +Y)
  const prismGroup = new THREE.Group();
  const pX = 0.28;
  const pY = footH + 0.40;

  const dish = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.195, 0.048, 24), steelMat);
  dish.position.set(pX, pY, -0.02);
  const prism = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.075, 0.024, 18), sapphireMat);
  prism.position.set(pX, pY + 0.022, -0.02);

  // Hinged thermal press cover slightly angled open so sapphire prism sparkles
  const hinge = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.045, 0.055), slateMat);
  hinge.position.set(pX, pY + 0.04, -0.21);
  const coverPivot = new THREE.Group();
  coverPivot.position.set(pX, pY + 0.05, -0.19);
  coverPivot.rotation.x = -0.78;
  const coverLid = new THREE.Mesh(new THREE.CylinderGeometry(0.155, 0.165, 0.042, 22), navyMat);
  coverLid.position.set(0, 0.02, 0.17);
  const coverTab = new THREE.Mesh(new THREE.BoxGeometry(0.10, 0.02, 0.045), tealMat);
  coverTab.position.set(0, 0.045, 0.31);
  coverPivot.add(coverLid, coverTab);

  prismGroup.add(dish, prism, hinge, coverPivot);
  registerInstrumentPart(root, prismGroup, partsMeta.dr_sapphire_prism, handles);

  // 4. LED LIGHT SOURCE & CCD ARRAY DETECTOR (+X, +Z)
  const optGroup = new THREE.Group();
  const ledHead = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.036, 0.12, 14), amberMat);
  ledHead.rotation.z = 0.55;
  ledHead.position.set(pX - 0.12, footH + 0.25, -0.02);
  const ccdBar = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.055, 0.085), cyanMat);
  ccdBar.position.set(pX + 0.09, footH + 0.24, 0.02);
  const optPCB = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.024, 0.18), tealMat);
  optPCB.position.set(pX, footH + 0.18, 0.0);
  optGroup.add(ledHead, ccdBar, optPCB);
  registerInstrumentPart(root, optGroup, partsMeta.dr_led_ccd_optics, handles);

  // 5. PERISTALTIC SIPPER TUBING & DRAIN BOTTLE (-X, +Y)
  const sipGroup = new THREE.Group();
  const drainBottle = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.088, 0.26, 16), glassMat);
  drainBottle.position.set(-0.72, footH + 0.13, -0.04);
  const drainCap = new THREE.Mesh(new THREE.CylinderGeometry(0.042, 0.042, 0.042, 12), amberMat);
  drainCap.position.set(-0.72, footH + 0.275, -0.04);
  const drainBase = new THREE.Mesh(new THREE.CylinderGeometry(0.10, 0.105, footH, 14), rubberMat);
  drainBase.position.set(-0.72, footH / 2, -0.04);

  const sipCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(uX - 0.12, uY + 0.05, -0.10),
    new THREE.Vector3(-0.56, footH + 0.44, -0.12),
    new THREE.Vector3(-0.72, footH + 0.40, -0.04),
    new THREE.Vector3(-0.72, footH + 0.28, -0.04),
  ]);
  const sipTube = new THREE.Mesh(new THREE.TubeGeometry(sipCurve, 18, 0.011, 8, false), tubeMat);

  sipGroup.add(drainBase, drainBottle, drainCap, sipTube);
  registerInstrumentPart(root, sipGroup, partsMeta.dr_sipper_drain, handles);

  // 6. TOUCHSCREEN — DENSITY & nD (+Z)
  const uiGroup = new THREE.Group();
  const scrPivot = new THREE.Group();
  scrPivot.position.set(0, footH + 0.24, 0.415);
  scrPivot.rotation.x = -0.34;
  const bezel = new THREE.Mesh(new THREE.BoxGeometry(0.84, 0.26, 0.046), navyMat);
  const lcd = new THREE.Mesh(
    new THREE.PlaneGeometry(0.76, 0.22),
    new THREE.MeshBasicMaterial({ map: createDensityRefractoScreenTexture() })
  );
  lcd.position.set(0, 0, 0.025);
  scrPivot.add(bezel, lcd);
  uiGroup.add(scrPivot);
  registerInstrumentPart(root, uiGroup, partsMeta.dr_touchscreen, handles);

  root.updateMatrixWorld(true);
  const boundingBox = new THREE.Box3().setFromObject(root);
  const triangleCount = countObjectTriangles(root);

  return { root, parts: handles, source: 'procedural', triangleCount, boundingBox };
}
