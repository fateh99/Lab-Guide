import * as THREE from 'three';
import type {
  Instrument3DAssembly,
  Instrument3DCameraPreset,
  Instrument3DPartHandle,
  Instrument3DPartMetadata,
} from '../../types/instrument3DModel';
import { countObjectTriangles, registerInstrumentPart } from '../instrument3DGlbLoader';

export const partsMeta: Record<string, Instrument3DPartMetadata> = {
  bi_main_chassis: {
    id: 'bi_main_chassis',
    nameAr: 'الهيكل الرئيسي ووحدة الإلكترونيات',
    nameEn: 'Main Reader Chassis & Base',
    roleAr:
      'هيكل مكتبي مائل ومدمج يضم لوحات قراءة التألق البصري ومغذيات الطاقة والعزل الحراري لكتلة التحضين.',
    roleEn:
      'Compact sloped benchtop enclosure housing fluorometric electronics, regulated power supply, and thermal insulation around the incubator deck.',
    specsAr: 'تصميم مدمج مائل • عزل حراري • قواعد مطاطية',
    specsEn: 'Compact Sloped Reader • Thermal Isolation • Low Profile',
    accentHex: '#1E293B',
    explodeOffset: [0, 0, 0],
  },
  bi_dust_cover: {
    id: 'bi_dust_cover',
    nameAr: 'الغطاء الشفاف العلوي لحماية آبار التحضين',
    nameEn: 'Transparent Hinged Dust Cover',
    roleAr:
      'غطاء علوي مفصلي شفاف يحمي قوارير المؤشرات الحيوية من الأبخرة والضوء الخارجي مع إتاحة معاينة فورية لألوان الأغطية.',
    roleEn:
      'Clear hinged protective lid shielding incubation wells from drafts and ambient glare while keeping color-coded BI vials visible.',
    specsAr: 'غطاء شفاف مفصلي • حماية من الغبار والضوء • فتح سهل',
    specsEn: 'Clear Hinged Lid • Ambient Shield • Full Visibility',
    accentHex: '#38BDF8',
    explodeOffset: [0, 0.24, 0.08],
  },
  bi_vials: {
    id: 'bi_vials',
    nameAr: 'قوارير المؤشرات الحيوية وأمبولات الوسط الزجاجي',
    nameEn: 'BI Vials — Geobacillus stearothermophilus',
    roleAr:
      'مصفوفة من 16 قارورة مؤشر حيوي ذاتية الاحتواء بأغطية ملونة (بنفسجي/أخضر/عنبري) تحوي أبواغ Geobacillus ووسط نمو متألق.',
    roleEn:
      'Array of 16 self-contained biological indicator vials with purple, green, and amber caps containing Geobacillus spores and media ampoules.',
    specsAr: '16 بئر تحضين • أغطية مرمزة لونياً • USP <1229.5>',
    specsEn: '16 Self-Contained BI Vials • Color-Coded Caps • USP <1229.5>',
    accentHex: '#8B5CF6',
    explodeOffset: [0, 0.14, 0.20],
  },
  bi_heated_block: {
    id: 'bi_heated_block',
    nameAr: 'كتلة التحضين المعدنية عند 57 °C وحساسات التألق البصري',
    nameEn: 'Heated Incubation Block & Optical Fluorometers',
    roleAr:
      'كتلة ألمنيوم دقيقة التحكّم الحراري عند 57.0 °C تضم 16 بئراً مع حساسات تألق ضوئي لقراءة النتيجة الإيجابية/السلبية خلال دقائق.',
    roleEn:
      'Precision 57.0 °C aluminum heater block machined with 16 wells, each paired with an optical fluorometer for rapid enzymatic detection.',
    specsAr: 'حرارة ثابتة 57.0 °C • 16 حساس تألق ضوئي • قراءة سريعة',
    specsEn: '57.0 °C Heater Block • 16 Fluorometers • Rapid Readout',
    accentHex: '#0D9488',
    explodeOffset: [0, 0.14, -0.02],
  },
  bi_led_lcd: {
    id: 'bi_led_lcd',
    nameAr: 'مصفوفة مؤشرات الحالة والشاشة الرقمية',
    nameEn: 'Status LED Array & Front LCD — PASS/FAIL',
    roleAr:
      'صف مؤشرات LED خضراء وصفراء فوق شاشة لمس أمامية تعرض درجة الحرارة (57.0 °C) ونوع الكائن (Geobacillus) ونتيجة المطابقة PASS/FAIL.',
    roleEn:
      'Row of green/amber well status LEDs paired with a front LCD reporting 57.0 °C incubation, Geobacillus protocol, and PASS/FAIL results.',
    specsAr: '57.0 °C / Geobacillus / PASS • مؤشرات LED ملونة',
    specsEn: '57.0 °C / Geobacillus / PASS • Status LED Array',
    accentHex: '#10B981',
    explodeOffset: [0.12, 0.02, 0.22],
  },
};

export const cameraPreset: Instrument3DCameraPreset = {
  viewDirection: [1.80, 1.06, 2.98],
  fovDeg: 36,
  targetHeightFill: 0.61,
  usableHeightMarginFactor: 0.94,
  targetWidthFill: 0.86,
};

function createBiScreenTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 480;
  canvas.height = 192;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#07131e';
    ctx.fillRect(0, 0, 480, 192);
    ctx.strokeStyle = '#0d9488';
    ctx.lineWidth = 4;
    ctx.strokeRect(6, 6, 468, 180);

    ctx.fillStyle = '#0d9488';
    ctx.fillRect(14, 14, 452, 30);
    ctx.fillStyle = '#f8fafc';
    ctx.font = 'bold 16px ui-monospace, monospace';
    ctx.fillText('BI AUTO-READER  •  USP <1229.5>', 24, 35);

    ctx.fillStyle = '#fbbf24';
    ctx.font = 'bold 46px ui-monospace, monospace';
    ctx.fillText('57.0 °C', 22, 100);

    ctx.fillStyle = '#34d399';
    ctx.font = 'bold 46px ui-monospace, monospace';
    ctx.fillText('PASS', 292, 100);

    ctx.fillStyle = '#1e293b';
    ctx.fillRect(22, 118, 436, 48);
    ctx.fillStyle = '#38bdf8';
    ctx.font = 'bold 20px ui-monospace, monospace';
    ctx.fillText('Geobacillus stearothermophilus', 38, 149);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  return tex;
}

export function build(): Instrument3DAssembly {
  const root = new THREE.Group();
  root.name = 'generic_bi_auto_reader_procedural';
  const handles: Instrument3DPartHandle[] = [];

  const bodyWhite = new THREE.MeshStandardMaterial({ color: 0xeaf0f6, roughness: 0.28, metalness: 0.20 });
  const navyMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.42, metalness: 0.34 });
  const slateMat = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.46, metalness: 0.40 });
  const steelMat = new THREE.MeshStandardMaterial({ color: 0xdbe3ec, roughness: 0.20, metalness: 0.88 });
  const tealMat = new THREE.MeshStandardMaterial({ color: 0x0d9488, roughness: 0.28, metalness: 0.22 });
  const purpleCapMat = new THREE.MeshStandardMaterial({ color: 0x8b5cf6, roughness: 0.34, metalness: 0.14 });
  const greenCapMat = new THREE.MeshStandardMaterial({ color: 0x10b981, roughness: 0.34, metalness: 0.14 });
  const amberCapMat = new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.34, metalness: 0.14 });
  const rubberMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.90 });

  // Soft status LEDs (mild emissive, NO Bloom)
  const ledGreenMat = new THREE.MeshStandardMaterial({
    color: 0x34d399,
    emissive: 0x10b981,
    emissiveIntensity: 0.80,
    roughness: 0.2,
  });
  const ledAmberMat = new THREE.MeshStandardMaterial({
    color: 0xfbbf24,
    emissive: 0xf59e0b,
    emissiveIntensity: 0.78,
    roughness: 0.2,
  });
  const coverGlassMat = new THREE.MeshStandardMaterial({
    color: 0xe0f2fe,
    transparent: true,
    opacity: 0.30,
    roughness: 0.08,
    depthWrite: false,
    side: THREE.DoubleSide,
  });
  const vialGlassMat = new THREE.MeshStandardMaterial({
    color: 0xf0f9ff,
    transparent: true,
    opacity: 0.50,
    roughness: 0.10,
    depthWrite: false,
  });

  const footH = 0.036;
  const baseH = 0.20;
  const deckY = footH + baseH; // 0.236

  // 1. MAIN READER CHASSIS & BASE (FIXED)
  const chassisGroup = new THREE.Group();
  [
    [-0.29, -0.22],
    [0.29, -0.22],
    [-0.29, 0.22],
    [0.29, 0.22],
  ].forEach(([fx, fz]) => {
    const f = new THREE.Mesh(new THREE.CylinderGeometry(0.034, 0.042, footH, 14), rubberMat);
    f.position.set(fx, footH / 2, fz);
    chassisGroup.add(f);
  });

  const lowerNavy = new THREE.Mesh(new THREE.BoxGeometry(0.74, 0.10, 0.56), navyMat);
  lowerNavy.position.set(0, footH + 0.05, 0);
  const upperWhite = new THREE.Mesh(new THREE.BoxGeometry(0.72, 0.11, 0.54), bodyWhite);
  upperWhite.position.set(0, footH + 0.15, 0);
  const tealBelt = new THREE.Mesh(new THREE.BoxGeometry(0.746, 0.018, 0.566), tealMat);
  tealBelt.position.set(0, footH + 0.102, 0);
  const rearLip = new THREE.Mesh(new THREE.BoxGeometry(0.72, 0.06, 0.08), slateMat);
  rearLip.position.set(0, deckY + 0.028, -0.23);

  chassisGroup.add(lowerNavy, upperWhite, tealBelt, rearLip);
  registerInstrumentPart(root, chassisGroup, partsMeta.bi_main_chassis, handles);

  // 2. TRANSPARENT HINGED DUST COVER (+Y, +Z)
  const coverGroup = new THREE.Group();
  const hingePivot = new THREE.Group();
  hingePivot.position.set(0, deckY + 0.058, -0.19);
  hingePivot.rotation.x = -0.45; // tilted gently open
  const hood = new THREE.Mesh(new THREE.BoxGeometry(0.58, 0.085, 0.38), coverGlassMat);
  hood.position.set(0, 0.042, 0.19);
  const frameF = new THREE.Mesh(new THREE.BoxGeometry(0.59, 0.016, 0.024), navyMat);
  frameF.position.set(0, 0.01, 0.38);
  const handle = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.016, 0.024), tealMat);
  handle.position.set(0, 0.084, 0.37);
  hingePivot.add(hood, frameF, handle);
  coverGroup.add(hingePivot);
  registerInstrumentPart(root, coverGroup, partsMeta.bi_dust_cover, handles);

  // 3. BI VIALS — Geobacillus stearothermophilus (+Z, +Y)
  const vialsGroup = new THREE.Group();
  const cols = [-0.18, -0.06, 0.06, 0.18];
  const rows = [-0.11, -0.03, 0.05, 0.13];
  const capMats = [purpleCapMat, greenCapMat, amberCapMat, purpleCapMat];
  rows.forEach((rz, ri) => {
    cols.forEach((cx, ci) => {
      const tube = new THREE.Mesh(new THREE.CylinderGeometry(0.020, 0.018, 0.078, 12), vialGlassMat);
      tube.position.set(cx, deckY + 0.048, rz);
      const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.024, 12), capMats[(ri + ci) % 4]);
      cap.position.set(cx, deckY + 0.094, rz);
      vialsGroup.add(tube, cap);
    });
  });
  registerInstrumentPart(root, vialsGroup, partsMeta.bi_vials, handles);

  // 4. HEATED INCUBATION BLOCK & OPTICAL FLUOROMETERS (+Y)
  const blockGroup = new THREE.Group();
  const metalBlock = new THREE.Mesh(new THREE.BoxGeometry(0.54, 0.048, 0.34), steelMat);
  metalBlock.position.set(0, deckY + 0.018, 0.01);
  // 16 recessed dark fluorometer well collars
  rows.forEach((rz) => {
    cols.forEach((cx) => {
      const wellRing = new THREE.Mesh(new THREE.TorusGeometry(0.024, 0.0045, 6, 14), navyMat);
      wellRing.rotation.x = Math.PI / 2;
      wellRing.position.set(cx, deckY + 0.044, rz);
      blockGroup.add(wellRing);
    });
  });
  blockGroup.add(metalBlock);
  registerInstrumentPart(root, blockGroup, partsMeta.bi_heated_block, handles);

  // 5. STATUS LED ARRAY & FRONT LCD — PASS/FAIL (+X, +Z)
  const uiGroup = new THREE.Group();
  // Row of 8 tiny green/amber status indicator dots along front lip
  for (let i = 0; i < 8; i++) {
    const dot = new THREE.Mesh(
      new THREE.CylinderGeometry(0.010, 0.010, 0.010, 10),
      i === 5 ? ledAmberMat : ledGreenMat
    );
    dot.position.set(-0.21 + i * 0.06, deckY + 0.012, 0.235);
    uiGroup.add(dot);
  }
  const scrPivot = new THREE.Group();
  scrPivot.position.set(0, footH + 0.11, 0.292);
  scrPivot.rotation.x = -0.34;
  const bezel = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.155, 0.026), navyMat);
  const trim = new THREE.Mesh(new THREE.BoxGeometry(0.468, 0.014, 0.032), tealMat);
  trim.position.set(0, -0.078, 0);
  const lcd = new THREE.Mesh(new THREE.PlaneGeometry(0.41, 0.128), new THREE.MeshBasicMaterial({ map: createBiScreenTexture() }));
  lcd.position.set(0, 0.004, 0.015);
  scrPivot.add(bezel, trim, lcd);
  uiGroup.add(scrPivot);
  registerInstrumentPart(root, uiGroup, partsMeta.bi_led_lcd, handles);

  root.updateMatrixWorld(true);
  const boundingBox = new THREE.Box3().setFromObject(root);
  const triangleCount = countObjectTriangles(root);

  return { root, parts: handles, source: 'procedural', triangleCount, boundingBox };
}
