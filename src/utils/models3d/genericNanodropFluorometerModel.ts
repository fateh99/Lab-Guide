import * as THREE from 'three';
import type {
  Instrument3DAssembly,
  Instrument3DCameraPreset,
  Instrument3DPartHandle,
  Instrument3DPartMetadata,
} from '../../types/instrument3DModel';
import { countObjectTriangles, registerInstrumentPart } from '../instrument3DGlbLoader';

export const partsMeta: Record<string, Instrument3DPartMetadata> = {
  nd_dual_base: {
    id: 'nd_dual_base',
    nameAr: 'القاعدة المشتركة وهيكل مقياس الطيف الميكروي',
    nameEn: 'Dual Base & Microvolume Optical Chassis',
    roleAr:
      'محطة مكتبية ثنائية منخفضة وأنيقة تجمع مقياس الطيف الميكروي (NanoDrop) على اليسار ومقياس الفلورة (Qubit) على اليمين على قاعدة موحّدة.',
    roleEn:
      'Unified sleek dual base pairing the microvolume UV-Vis spectrophotometer (left) with the compact dsDNA fluorometer (right).',
    specsAr: 'قاعدة مزدوجة • إطار أبيض/كحلي • لمسة فيروزية',
    specsEn: 'Unified Dual Base • Compact Benchtop',
    accentHex: '#1E293B',
    explodeOffset: [0, 0, 0],
  },
  nd_pedestal_arm: {
    id: 'nd_pedestal_arm',
    nameAr: 'الذراع العلوية المفصلية وحافة الضغط الضوئية',
    nameEn: 'Sample Retention Pedestal Arm & Upper Mirror',
    roleAr:
      'ذراع علوية مفصلية قصيرة تهبط برفق على قطرة العينة الميكروية (1 µL) لتشكيل عمود سائل مستقر بفضل التوتر السطحي.',
    roleEn:
      'Short hinged upper retention arm lowering its mirror pedestal onto a 1 µL droplet to form a calibrated surface-tension optical column.',
    specsAr: 'ذراع مفصلية • عمود سائل 1 µL • دون كوفيت',
    specsEn: 'Hinged Upper Arm • 1 µL Micro-Column',
    accentHex: '#0D9488',
    explodeOffset: [-0.14, 0.22, 0.0],
  },
  nd_lower_pedestal_ccd: {
    id: 'nd_lower_pedestal_ccd',
    nameAr: 'قاعدة القطرة الفولاذية السفلية وكاشف مصفوفة UV-Vis',
    nameEn: 'Lower Pedestal, Xenon Lamp & Linear CCD',
    roleAr:
      'قاعدة فولاذية تحمل قطرة العينة السماوية (1 µL) متصلة بمصباح زينون ومطياف مصفوفة CCD خطية لقياس الامتصاص عند 260/280 و260/230 nm.',
    roleEn:
      'Stainless sample pedestal coupled to a pulsed xenon source and linear CCD array quantifying absorbance ratios (260/280, 260/230).',
    specsAr: 'مصباح زينون • مصفوفة CCD • 190–850 nm',
    specsEn: 'Xenon Source • Linear CCD • 260/280 Ratios',
    accentHex: '#38BDF8',
    explodeOffset: [-0.14, 0.04, 0.18],
  },
  nd_fluorometer_lid: {
    id: 'nd_fluorometer_lid',
    nameAr: 'جهاز الفلوروميتر المدمج وغطاء حجرة الأنبوب',
    nameEn: 'Compact Fluorometer Housing & Flip Lid',
    roleAr:
      'وحدة فلوروميتر مدمجة (Qubit-style) بغطاء علوي مفصلي داكن يحجب الضوء المحيط عند قياس تركيز الحمض النووي ثنائي السلسلة (dsDNA).',
    roleEn:
      'Compact Qubit-style fluorometer housing with hinged light-blocking flip lid sealing the sample tube well during fluorescence readout.',
    specsAr: 'حجرة محكمة الضوء • غطاء مفصلي علوي',
    specsEn: 'Light-Tight Well • Hinged Flip Lid',
    accentHex: '#0284C7',
    explodeOffset: [0.14, 0.20, 0.0],
  },
  nd_assay_tube_led: {
    id: 'nd_assay_tube_led',
    nameAr: 'أنبوب الفلورة 0.5 mL ووحدة الإثارة LED الزرقاء/الحمراء',
    nameEn: '0.5 mL Assay Tube, Dual LED & Photodiode',
    roleAr:
      'أنبوب PCR شفاف رقيق الجدار (0.5 mL) داخل بئر القراءة تحيط به مصابيح إثارة LED زرقاء وحمراء وكاشف فلورة فوتوديود عالي الحساسية.',
    roleEn:
      'Thin-wall 0.5 mL clear PCR assay tube illuminated by dual blue/red excitation LEDs paired with a sensitive fluorescence photodiode.',
    specsAr: 'أنبوب 0.5 mL • إثارة زرقاء/حمراء • dsDNA ng/µL',
    specsEn: '0.5 mL Assay Tube • Dual Blue/Red LED Optics',
    accentHex: '#06B6D4',
    explodeOffset: [0.14, 0.04, 0.18],
  },
  nd_status_touchscreen: {
    id: 'nd_status_touchscreen',
    nameAr: 'لوحة العرض التفاعلية لمنحنى الامتصاص 260/280',
    nameEn: 'Status Touchscreen — ng/µL & Purity Ratios',
    roleAr:
      'شاشة لمس أمامية تعرض منحنى امتصاص UV-Vis عند 260 nm ونسب النقاوة (260/280 = 1.86) وتركيز الفلورة الدقيق (dsDNA ng/µL).',
    roleEn:
      'Interactive status touchscreen plotting the UV-Vis nucleic acid peak (260 nm), purity ratios (260/280 & 260/230), and Qubit dsDNA concentration.',
    specsAr: '260/280: 1.86 • 260/230: 2.12 • dsDNA ng/µL',
    specsEn: 'UV Peak + Purity Ratios + dsDNA Concentration',
    accentHex: '#22C55E',
    explodeOffset: [0, 0.02, 0.18],
  },
};

export const cameraPreset: Instrument3DCameraPreset = {
  viewDirection: [1.55, 1.15, 3.25],
  fovDeg: 36,
  targetHeightFill: 0.63,
  usableHeightMarginFactor: 0.94,
  targetWidthFill: 0.87,
};

function createNanoScreenTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 192;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#071522';
    ctx.fillRect(0, 0, 512, 192);
    ctx.strokeStyle = '#06b6d4';
    ctx.lineWidth = 5;
    ctx.strokeRect(6, 6, 500, 180);

    ctx.fillStyle = '#2dd4bf';
    ctx.font = 'bold 20px ui-monospace, monospace';
    ctx.fillText('NANODROP UV  •  QUBIT dsDNA', 22, 36);

    ctx.fillStyle = '#e0f2fe';
    ctx.font = 'bold 28px ui-monospace, monospace';
    ctx.fillText('260/280: 1.86', 22, 86);
    ctx.fillText('260/230: 2.12', 22, 128);

    ctx.fillStyle = '#38bdf8';
    ctx.font = 'bold 26px ui-monospace, monospace';
    ctx.fillText('42.8 ng/µL', 22, 168);

    // UV peak curve box
    ctx.strokeStyle = '#334155';
    ctx.lineWidth = 2;
    ctx.strokeRect(272, 50, 214, 118);
    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(286, 152);
    ctx.bezierCurveTo(328, 150, 355, 58, 385, 62);
    ctx.bezierCurveTo(418, 66, 438, 150, 474, 154);
    ctx.stroke();
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  return tex;
}

export function build(): Instrument3DAssembly {
  const root = new THREE.Group();
  root.name = 'generic_nanodrop_fluorometer_procedural';
  const handles: Instrument3DPartHandle[] = [];

  const bodyWhite = new THREE.MeshStandardMaterial({
    color: '#eef2f6',
    roughness: 0.4,
    metalness: 0.08,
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
    color: '#c8d2dc',
    roughness: 0.2,
    metalness: 0.88,
  });
  const rubberBlack = new THREE.MeshStandardMaterial({
    color: '#151e29',
    roughness: 0.85,
    metalness: 0.05,
  });
  const dropletCyan = new THREE.MeshStandardMaterial({
    color: '#38bdf8',
    emissive: '#0ea5e9',
    emissiveIntensity: 0.45,
    roughness: 0.1,
  });
  const tubeGlass = new THREE.MeshStandardMaterial({
    color: '#e0f2fe',
    transparent: true,
    opacity: 0.38,
    roughness: 0.08,
    metalness: 0.06,
    depthWrite: false,
  });
  const blueLed = new THREE.MeshStandardMaterial({
    color: '#38bdf8',
    emissive: '#0284c7',
    emissiveIntensity: 0.55,
    roughness: 0.2,
  });
  const redLed = new THREE.MeshStandardMaterial({
    color: '#fb7185',
    emissive: '#e11d48',
    emissiveIntensity: 0.55,
    roughness: 0.2,
  });

  // ── 1) Dual Base & Microvolume Optical Chassis (fixed) ───────────
  const baseGroup = new THREE.Group();
  baseGroup.name = 'nd_dual_base';

  const footGeo = new THREE.CylinderGeometry(0.03, 0.034, 0.02, 14);
  for (const [fx, fz] of [
    [-0.44, -0.20],
    [0.44, -0.20],
    [-0.44, 0.20],
    [0.44, 0.20],
  ]) {
    const foot = new THREE.Mesh(footGeo, rubberBlack);
    foot.position.set(fx, 0.01, fz);
    baseGroup.add(foot);
  }

  // Unified sleek dual plinth (width = 1.00)
  const plinth = new THREE.Mesh(new THREE.BoxGeometry(1.00, 0.065, 0.50), navyShell);
  plinth.position.set(0, 0.052, 0);
  const trim = new THREE.Mesh(new THREE.BoxGeometry(1.006, 0.014, 0.506), tealAccent);
  trim.position.set(0, 0.088, 0);

  // Left: NanoDrop body
  const nanoBody = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.145, 0.36), bodyWhite);
  nanoBody.position.set(-0.24, 0.165, -0.02);
  const hingePost = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.16, 0.09), navyShell);
  hingePost.position.set(-0.24, 0.28, -0.14);
  baseGroup.add(plinth, trim, nanoBody, hingePost);

  registerInstrumentPart(root, baseGroup, partsMeta.nd_dual_base, handles);

  // ── 2) Sample Retention Pedestal Arm (-X, +Y) ────────────────────
  const armGroup = new THREE.Group();
  armGroup.name = 'nd_pedestal_arm';

  const armPivot = new THREE.Group();
  armPivot.position.set(-0.24, 0.35, -0.12);
  armPivot.rotation.x = -0.35; // slightly open to display glowing 1 µL droplet

  const armBar = new THREE.Mesh(new THREE.BoxGeometry(0.088, 0.048, 0.24), bodyWhite);
  armBar.position.set(0, 0, 0.11);
  const armTip = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.022, 0.026, 16), steelMat);
  armTip.position.set(0, -0.032, 0.19);
  const armAccent = new THREE.Mesh(new THREE.BoxGeometry(0.092, 0.014, 0.12), tealAccent);
  armAccent.position.set(0, 0.026, 0.10);
  armPivot.add(armBar, armTip, armAccent);
  armGroup.add(armPivot);

  registerInstrumentPart(root, armGroup, partsMeta.nd_pedestal_arm, handles);

  // ── 3) Lower Pedestal, Xenon Lamp & CCD (-X, +Z) ─────────────────
  const pedGroup = new THREE.Group();
  pedGroup.name = 'nd_lower_pedestal_ccd';

  const pedCollar = new THREE.Mesh(new THREE.CylinderGeometry(0.044, 0.052, 0.026, 20), navyShell);
  pedCollar.position.set(-0.24, 0.248, 0.06);
  const pedSteel = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.028, 0.018, 18), steelMat);
  pedSteel.position.set(-0.24, 0.264, 0.06);
  // 1 µL cyan sample micro-droplet
  const droplet = new THREE.Mesh(new THREE.SphereGeometry(0.014, 14, 12), dropletCyan);
  droplet.scale.set(1.15, 0.72, 1.15);
  droplet.position.set(-0.24, 0.28, 0.06);

  const lampBox = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.068, 0.08), steelMat);
  lampBox.position.set(-0.24, 0.16, 0.02);
  pedGroup.add(pedCollar, pedSteel, droplet, lampBox);

  registerInstrumentPart(root, pedGroup, partsMeta.nd_lower_pedestal_ccd, handles);

  // ── 4) Compact Fluorometer Housing & Flip Lid (+X, +Y) ───────────
  const flGroup = new THREE.Group();
  flGroup.name = 'nd_fluorometer_lid';

  const flBody = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.165, 0.34), bodyWhite);
  flBody.position.set(0.24, 0.175, -0.02);
  const flAccent = new THREE.Mesh(new THREE.BoxGeometry(0.366, 0.018, 0.12), tealAccent);
  flAccent.position.set(0.24, 0.252, -0.02);
  // Flipped-open upper lid revealing 0.5 mL PCR tube well
  const flipLid = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.026, 0.16), navyShell);
  flipLid.position.set(0.24, 0.32, -0.10);
  flipLid.rotation.x = -0.92;
  flGroup.add(flBody, flAccent, flipLid);

  registerInstrumentPart(root, flGroup, partsMeta.nd_fluorometer_lid, handles);

  // ── 5) 0.5 mL Assay Tube, Dual LED & Photodiode (+X, +Z) ─────────
  const tubeGroup = new THREE.Group();
  tubeGroup.name = 'nd_assay_tube_led';

  const wellRim = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.042, 0.024, 18), navyShell);
  wellRim.position.set(0.24, 0.262, -0.02);
  const tube = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.016, 0.115, 16), tubeGlass);
  tube.position.set(0.24, 0.275, -0.02);
  const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.026, 0.026, 0.014, 16), bodyWhite);
  cap.position.set(0.24, 0.336, -0.02);
  // Dual excitation LEDs (blue & red) flanking well
  const ledB = new THREE.Mesh(new THREE.SphereGeometry(0.012, 10, 8), blueLed);
  ledB.position.set(0.195, 0.22, -0.02);
  const ledR = new THREE.Mesh(new THREE.SphereGeometry(0.012, 10, 8), redLed);
  ledR.position.set(0.285, 0.22, -0.02);
  tubeGroup.add(wellRim, tube, cap, ledB, ledR);

  registerInstrumentPart(root, tubeGroup, partsMeta.nd_assay_tube_led, handles);

  // ── 6) Status Touchscreen — ng/µL & Purity Ratios (+Z) ───────────
  const uiGroup = new THREE.Group();
  uiGroup.name = 'nd_status_touchscreen';

  const bezel = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.13, 0.03), navyShell);
  bezel.position.set(0.0, 0.155, 0.228);
  bezel.rotation.x = -0.45;
  const lcd = new THREE.Mesh(
    new THREE.PlaneGeometry(0.388, 0.106),
    new THREE.MeshBasicMaterial({ map: createNanoScreenTexture() })
  );
  lcd.position.set(0.0, 0.16, 0.246);
  lcd.rotation.x = -0.45;
  uiGroup.add(bezel, lcd);

  registerInstrumentPart(root, uiGroup, partsMeta.nd_status_touchscreen, handles);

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
