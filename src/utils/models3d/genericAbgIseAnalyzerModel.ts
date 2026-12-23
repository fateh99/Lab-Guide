import * as THREE from 'three';
import type {
  Instrument3DAssembly,
  Instrument3DCameraPreset,
  Instrument3DPartHandle,
  Instrument3DPartMetadata,
} from '../../types/instrument3DModel';
import { countObjectTriangles, registerInstrumentPart } from '../instrument3DGlbLoader';

export const partsMeta: Record<string, Instrument3DPartMetadata> = {
  abg_chassis_base: {
    id: 'abg_chassis_base',
    nameAr: 'الهيكل الرئيسي وقاعدة الطاقة والاتصال',
    nameEn: 'Compact Chassis & Power Base',
    roleAr:
      'مكعّب سريري مدمج ومتين مصمّم لوحدات العناية المركزة والطوارئ (POC) مع قاعدة طاقة واتصال شبكي داخلي.',
    roleEn:
      'Compact point-of-care clinical chassis designed for ICU and ER benches with integrated power supply and LIS network base.',
    specsAr: 'هيكل أبيض/كحلي • حجم مدمج • POC / ICU',
    specsEn: 'Compact White/Navy Cube • ICU/ER Point-of-Care',
    accentHex: '#1E293B',
    explodeOffset: [0, 0, 0],
  },
  abg_sample_port_syringe: {
    id: 'abg_sample_port_syringe',
    nameAr: 'منفذ الإدخال القابل للقلب والحقنة الشريانية',
    nameEn: 'Flip-Up Sample Port & Heparinized Syringe',
    roleAr:
      'منفذ سحب أمامي مفصلي قابل للقلب يستقبل حقنة دم شرياني مهيبرنة (Heparinized Syringe) لمنع دخول فقاعات الهواء المؤثرة على pO₂ وpCO₂.',
    roleEn:
      'Flip-up automatic sample inlet accepting a heparinized arterial blood syringe while sealing out atmospheric air bubbles.',
    specsAr: 'حقنة دم شرياني مهيبرنة • منع فقاعات الهواء',
    specsEn: 'Flip-Up Inlet • Heparinized Arterial Syringe',
    accentHex: '#DC2626',
    explodeOffset: [-0.14, 0.04, 0.22],
  },
  abg_sensor_cassette: {
    id: 'abg_sensor_cassette',
    nameAr: 'كاسيت الحساسات المتعددة (pH / Gases / ISE / Metabolites)',
    nameEn: 'Snap-In Sensor Cassette — pH / Gases / ISE / Metabolites',
    roleAr:
      'كاسيت حساسات قابل للتبديل السريع يضم أقطاب قياس pH وpCO₂ وpO₂ والأيونات الانتقائية (Na⁺/K⁺/Cl⁻/Ca²⁺) واللاكتات/الجلوكوز.',
    roleEn:
      'Snap-in multi-analyte microfluidic sensor cassette measuring pH, blood gases, ISE electrolytes, and lactate/glucose metabolites.',
    specsAr: 'pH / pCO₂ / pO₂ • Na⁺ / K⁺ / Cl⁻ / Ca²⁺ • Lac',
    specsEn: 'Snap-In Cassette • Gases / ISE / Lactate',
    accentHex: '#0D9488',
    explodeOffset: [0, 0.16, 0.18],
  },
  abg_co_oximetry_bench: {
    id: 'abg_co_oximetry_bench',
    nameAr: 'وحدة قياس الأكسدة الطيفية المصغّرة (CO-Oximetry)',
    nameEn: 'Micro-CO-Oximetry Optical Bench',
    roleAr:
      'منصة طيفية مصغّرة تقيس الهيموغلوبين الكلي وتشبع الأكسجين (sO₂) وكربوكسي/ميت-هيموغلوبين عبر امتصاص أطوال موجية متعددة.',
    roleEn:
      'Miniaturized multi-wavelength optical bench quantifying total hemoglobin, sO₂, carboxyhemoglobin, and methemoglobin fractions.',
    specsAr: 'قياس طيفي مصغّر • sO₂ / tHb / COHb / MetHb',
    specsEn: 'Micro-CO-Oximeter • Multi-Wavelength Optical Path',
    accentHex: '#0284C7',
    explodeOffset: [0, 0.22, -0.02],
  },
  abg_reagent_pack: {
    id: 'abg_reagent_pack',
    nameAr: 'خرطوشة المعايرة والنفايات المتكاملة (All-in-One)',
    nameEn: 'Removable All-in-One Reagent & Waste Pack',
    roleAr:
      'خرطوشة جانبية قابلة للسحب تجمع محاليل المعايرة والغسيل وحجرة النفايات الحيوية المختومة داخل عبوة واحدة آمنة.',
    roleEn:
      'Slide-out all-in-one reagent cartridge integrating automatic calibration buffers, wash solutions, and sealed biohazard waste.',
    specsAr: 'معايرة + نفايات في عبوة واحدة • استبدال سريع',
    specsEn: 'All-in-One Pack • Calibration & Sealed Waste',
    accentHex: '#38BDF8',
    explodeOffset: [0.18, 0.12, 0.0],
  },
  abg_front_screen: {
    id: 'abg_front_screen',
    nameAr: 'الشاشة اللمسية المائلة والطابعة الحرارية المدمجة',
    nameEn: 'Front Touchscreen & Mini Printer',
    roleAr:
      'شاشة لمس مائلة كبيرة تعرض القراءات الفورية (pH 7.38 / pCO₂ / pO₂ / Na⁺ / K⁺ / Cl⁻ / Ca²⁺ / Lac) فوق طابعة حرارية فورية.',
    roleEn:
      'Large angled touchscreen presenting rapid blood gas, electrolyte, and lactate panels above a built-in thermal ticket printer.',
    specsAr: 'pH 7.38 • pCO₂/pO₂ • ISE • Lac • طابعة فورية',
    specsEn: 'Large Touch Display • Full ABG/ISE Panel • Printer',
    accentHex: '#06B6D4',
    explodeOffset: [0, 0.0, 0.24],
  },
};

export const cameraPreset: Instrument3DCameraPreset = {
  viewDirection: [1.85, 1.0, 2.95],
  fovDeg: 36,
  targetHeightFill: 0.66,
  usableHeightMarginFactor: 0.94,
  targetWidthFill: 0.84,
};

function createAbgScreenTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 360;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#071522';
    ctx.fillRect(0, 0, 512, 360);
    ctx.strokeStyle = '#06b6d4';
    ctx.lineWidth = 6;
    ctx.strokeRect(8, 8, 496, 344);

    ctx.fillStyle = '#2dd4bf';
    ctx.font = 'bold 22px ui-monospace, monospace';
    ctx.fillText('ABG / CO-OX / ISE  •  STAT', 24, 44);

    ctx.fillStyle = '#e0f2fe';
    ctx.font = 'bold 34px ui-monospace, monospace';
    ctx.fillText('pH    7.38', 24, 102);
    ctx.fillText('pCO₂  41 mmHg', 24, 152);
    ctx.fillText('pO₂   94 mmHg', 24, 202);

    ctx.fillStyle = '#38bdf8';
    ctx.font = 'bold 28px ui-monospace, monospace';
    ctx.fillText('Na⁺ 140   K⁺  4.1', 24, 256);
    ctx.fillText('Cl⁻ 102   Ca²⁺ 1.18', 24, 298);

    ctx.fillStyle = '#fbbf24';
    ctx.font = 'bold 26px ui-monospace, monospace';
    ctx.fillText('Lac 1.2 mmol/L • sO₂ 98%', 24, 336);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  return tex;
}

export function build(): Instrument3DAssembly {
  const root = new THREE.Group();
  root.name = 'generic_abg_ise_analyzer_procedural';
  const handles: Instrument3DPartHandle[] = [];

  // Shared materials
  const bodyWhite = new THREE.MeshStandardMaterial({
    color: '#eef2f6',
    roughness: 0.4,
    metalness: 0.08,
  });
  const bodySilver = new THREE.MeshStandardMaterial({
    color: '#cbd5e1',
    roughness: 0.34,
    metalness: 0.5,
  });
  const navyShell = new THREE.MeshStandardMaterial({
    color: '#1b2b42',
    roughness: 0.46,
    metalness: 0.25,
  });
  const tealAccent = new THREE.MeshStandardMaterial({
    color: '#0d9488',
    roughness: 0.32,
    metalness: 0.22,
  });
  const steelMat = new THREE.MeshStandardMaterial({
    color: '#c2ccd6',
    roughness: 0.22,
    metalness: 0.86,
  });
  const rubberBlack = new THREE.MeshStandardMaterial({
    color: '#151e29',
    roughness: 0.85,
    metalness: 0.05,
  });
  const clearPlastic = new THREE.MeshStandardMaterial({
    color: '#e0f2fe',
    transparent: true,
    opacity: 0.36,
    roughness: 0.1,
    metalness: 0.05,
    depthWrite: false,
  });
  const arterialRed = new THREE.MeshStandardMaterial({
    color: '#b91c1c',
    roughness: 0.24,
    metalness: 0.05,
  });

  // ── 1) Compact Chassis & Power Base (fixed) ──────────────────────
  const baseGroup = new THREE.Group();
  baseGroup.name = 'abg_chassis_base';

  const footGeo = new THREE.CylinderGeometry(0.032, 0.036, 0.022, 14);
  for (const [fx, fz] of [
    [-0.26, -0.22],
    [0.26, -0.22],
    [-0.26, 0.22],
    [0.26, 0.22],
  ]) {
    const foot = new THREE.Mesh(footGeo, rubberBlack);
    foot.position.set(fx, 0.011, fz);
    baseGroup.add(foot);
  }

  const plinth = new THREE.Mesh(new THREE.BoxGeometry(0.64, 0.068, 0.56), navyShell);
  plinth.position.set(0, 0.056, 0);
  baseGroup.add(plinth);

  const cubeBody = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.54, 0.48), bodyWhite);
  cubeBody.position.set(0, 0.36, -0.02);
  baseGroup.add(cubeBody);

  // Subtle side accent bar & top trim
  const topAccent = new THREE.Mesh(new THREE.BoxGeometry(0.63, 0.022, 0.49), tealAccent);
  topAccent.position.set(0, 0.635, -0.02);
  baseGroup.add(topAccent);

  const sideStrip = new THREE.Mesh(new THREE.BoxGeometry(0.014, 0.46, 0.028), tealAccent);
  sideStrip.position.set(-0.314, 0.36, 0.16);
  baseGroup.add(sideStrip);

  registerInstrumentPart(root, baseGroup, partsMeta.abg_chassis_base, handles);

  // ── 2) Flip-Up Sample Port & Heparinized Syringe (-X, +Z) ────────
  const portGroup = new THREE.Group();
  portGroup.name = 'abg_sample_port_syringe';

  const portBezel = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.09, 0.075), navyShell);
  portBezel.position.set(-0.20, 0.61, 0.20);
  portGroup.add(portBezel);

  // Flipped-up metallic sampling inlet collar
  const inletProbe = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.02, 0.065, 14), steelMat);
  inletProbe.rotation.x = 0.72;
  inletProbe.position.set(-0.20, 0.635, 0.25);
  portGroup.add(inletProbe);

  // Heparinized arterial blood syringe docked in inlet
  const syrPivot = new THREE.Group();
  syrPivot.position.set(-0.20, 0.68, 0.30);
  syrPivot.rotation.x = 0.72;

  const syrBarrel = new THREE.Mesh(
    new THREE.CylinderGeometry(0.02, 0.02, 0.15, 16),
    clearPlastic
  );
  syrPivot.add(syrBarrel);

  const bloodSample = new THREE.Mesh(
    new THREE.CylinderGeometry(0.017, 0.017, 0.088, 16),
    arterialRed
  );
  bloodSample.position.y = -0.025;
  syrPivot.add(bloodSample);

  const plunger = new THREE.Mesh(
    new THREE.CylinderGeometry(0.008, 0.008, 0.11, 10),
    bodyWhite
  );
  plunger.position.y = 0.095;
  syrPivot.add(plunger);

  const thumbPad = new THREE.Mesh(
    new THREE.CylinderGeometry(0.026, 0.026, 0.012, 14),
    arterialRed
  );
  thumbPad.position.y = 0.152;
  syrPivot.add(thumbPad);

  portGroup.add(syrPivot);

  registerInstrumentPart(root, portGroup, partsMeta.abg_sample_port_syringe, handles);

  // ── 3) Snap-In Sensor Cassette (+Y, +Z) ──────────────────────────
  const cassGroup = new THREE.Group();
  cassGroup.name = 'abg_sensor_cassette';

  const cassette = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.14, 0.16), tealAccent);
  cassette.position.set(-0.12, 0.44, 0.04);
  cassGroup.add(cassette);

  // Gold/silver electrode sensor contacts across cassette front
  for (let i = 0; i < 6; i++) {
    const contact = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.018, 12), steelMat);
    contact.rotation.x = Math.PI / 2;
    contact.position.set(-0.20 + i * 0.032, 0.44, 0.125);
    cassGroup.add(contact);
  }

  registerInstrumentPart(root, cassGroup, partsMeta.abg_sensor_cassette, handles);

  // ── 4) Micro-CO-Oximetry Optical Bench (+Y) ──────────────────────
  const optGroup = new THREE.Group();
  optGroup.name = 'abg_co_oximetry_bench';

  const bench = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.08, 0.18), navyShell);
  bench.position.set(-0.08, 0.56, -0.04);
  optGroup.add(bench);

  const cuvette = new THREE.Mesh(new THREE.BoxGeometry(0.075, 0.04, 0.04), clearPlastic);
  cuvette.position.set(-0.08, 0.615, -0.04);
  optGroup.add(cuvette);

  const optSource = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.06, 14), steelMat);
  optSource.rotation.z = Math.PI / 2;
  optSource.position.set(-0.16, 0.615, -0.04);
  const optDet = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.06, 14), tealAccent);
  optDet.rotation.z = Math.PI / 2;
  optDet.position.set(0.0, 0.615, -0.04);
  optGroup.add(optSource, optDet);

  registerInstrumentPart(root, optGroup, partsMeta.abg_co_oximetry_bench, handles);

  // ── 5) Removable All-in-One Reagent & Waste Pack (+X, +Y) ────────
  const packGroup = new THREE.Group();
  packGroup.name = 'abg_reagent_pack';

  const packBody = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.34, 0.32), bodySilver);
  packBody.position.set(0.22, 0.30, -0.02);
  packGroup.add(packBody);

  const packFront = new THREE.Mesh(new THREE.BoxGeometry(0.184, 0.31, 0.024), tealAccent);
  packFront.position.set(0.22, 0.30, 0.145);
  packGroup.add(packFront);

  const pullHandle = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.028, 0.026), navyShell);
  pullHandle.position.set(0.22, 0.38, 0.168);
  packGroup.add(pullHandle);

  registerInstrumentPart(root, packGroup, partsMeta.abg_reagent_pack, handles);

  // ── 6) Front Touchscreen & Mini Printer (+Z) ─────────────────────
  const uiGroup = new THREE.Group();
  uiGroup.name = 'abg_front_screen';

  const bezel = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.32, 0.036), navyShell);
  bezel.position.set(0.04, 0.40, 0.228);
  bezel.rotation.x = -0.16;
  uiGroup.add(bezel);

  const lcd = new THREE.Mesh(
    new THREE.PlaneGeometry(0.42, 0.285),
    new THREE.MeshBasicMaterial({ map: createAbgScreenTexture() })
  );
  lcd.position.set(0.04, 0.402, 0.248);
  lcd.rotation.x = -0.16;
  uiGroup.add(lcd);

  // Integrated thermal printer slot below display
  const printerSlot = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.056, 0.03), navyShell);
  printerSlot.position.set(0.04, 0.16, 0.232);
  uiGroup.add(printerSlot);

  const paperTicket = new THREE.Mesh(new THREE.BoxGeometry(0.15, 0.062, 0.004), bodyWhite);
  paperTicket.position.set(0.04, 0.14, 0.258);
  paperTicket.rotation.x = 0.4;
  uiGroup.add(paperTicket);

  registerInstrumentPart(root, uiGroup, partsMeta.abg_front_screen, handles);

  // Strict grounding check
  root.updateMatrixWorld(true);
  const preBox = new THREE.Box3().setFromObject(root);
  if (Math.abs(preBox.min.y) > 0.0005) {
    root.position.y -= preBox.min.y;
    root.updateMatrixWorld(true);
  }
  const boundingBox = new THREE.Box3().setFromObject(root);
  const triangleCount = countObjectTriangles(root);

  return { root, parts: handles, source: 'procedural', triangleCount, boundingBox };
}
