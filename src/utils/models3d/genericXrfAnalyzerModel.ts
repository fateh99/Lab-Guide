import * as THREE from 'three';
import type {
  Instrument3DAssembly,
  Instrument3DCameraPreset,
  Instrument3DPartHandle,
  Instrument3DPartMetadata,
} from '../../types/instrument3DModel';
import { countObjectTriangles, registerInstrumentPart } from '../instrument3DGlbLoader';

/**
 * Standard bilingual metadata for the 5 modular sub-assemblies of `generic_xrf_analyzer`.
 */
export const partsMeta: Record<string, Instrument3DPartMetadata> = {
  xrf_shielded_enclosure: {
    id: 'xrf_shielded_enclosure',
    nameAr: 'الهيكل المحصّن بالرصاص وواجهة التشغيل',
    nameEn: 'Shielded Enclosure & Control Panel',
    roleAr:
      'يعزل الإشعاع السيني بالكامل داخل هيكل مبطن بالرصاص/الفولاذ مع شارة تحذير صفراء/سوداء، ويضم شاشة أمامية مائلة تعرض طيف الفلورة السينية للعينات.',
    roleEn:
      'Completely shields X-radiation inside a heavy lead/steel-lined benchtop enclosure featuring an X-ray hazard badge and angled live spectrum console.',
    specsAr: 'تدريع إشعاعي كامل • شارة تحذير X-Ray • شاشة طيف مائلة',
    specsEn: 'Full Lead/Steel Shielding • X-Ray Badge • Tilted Spectrum UI',
    accentHex: '#64748B',
    explodeOffset: [0, 0, 0],
  },
  xrf_interlocked_lid: {
    id: 'xrf_interlocked_lid',
    nameAr: 'الغطاء العلوي المحصّن لحجرة العينات',
    nameEn: 'Interlocked Sample Lid',
    roleAr:
      'يغلق حجرة العينات بإحكام ويضم مفتاح أمان كهربائي (Interlock) يوقف أنبوب الأشعة السينية فوراً عند محاولة الفتح أثناء القياس.',
    roleEn:
      'Seals the sample chamber from stray radiation and integrates dual safety interlocks that immediately cut X-ray tube power if opened during acquisition.',
    specsAr: 'غطاء مفصلي محصّن • قفل أمان مزدوج • مقبض فتح أمامي',
    specsEn: 'Shielded Hinged Lid • Dual Interlock • Ergonomic Latch',
    accentHex: '#F59E0B',
    explodeOffset: [0, 0.62, 0.34],
  },
  xrf_sample_carousel: {
    id: 'xrf_sample_carousel',
    nameAr: 'دوار أكواب العينات متعدد المواقع',
    nameEn: 'Multi-Position Sample Cup Carousel',
    roleAr:
      'يحمل 8 أكواب عينات (مساحيق مضغوطة أو سوائل بغشاء رقيق) ويدور آلياً لوضع كل عينة مباشرةً فوق نافذة الإثارة والكشف.',
    roleEn:
      'Rotates 8 sample cups (pressed pellets, solids, or thin-film liquid cells) precisely above the excitation beam and detector window for unattended runs.',
    specsAr: '8 مواقع دوّارة • أكواب 32–40 mm • دوران آلي للعينات',
    specsEn: '8-Position Carousel • 32–40 mm Cups • Auto-Indexing',
    accentHex: '#0D9488',
    explodeOffset: [0, 0.14, 0.72],
  },
  xrf_tube_filters: {
    id: 'xrf_tube_filters',
    nameAr: 'أنبوب الأشعة السينية وعجلة المرشحات الأولية',
    nameEn: 'X-Ray Tube & Collimator/Filter Wheel',
    roleAr:
      'يبعث أنبوب الروديوم (Rh) أو الفضة أشعة سينية أولية تثير ذرات العينة، بينما تحسن عجلة المرشحات المعدنية (Al/Ti/Cu/Fe) انتقائية التحليل وتخفض خلفية الطيف.',
    roleEn:
      'A Rh/Ag-anode X-ray tube irradiates the sample while a motorized wheel of metal primary filters (Al, Ti, Cu, Fe) optimizes excitation energy and suppresses background.',
    specsAr: 'أنبوب Rh حتى 50 kV • عجلة مرشحات معدنية • موجّه حزمة',
    specsEn: '50 kV Rh Tube • Primary Filter Wheel • Beam Collimator',
    accentHex: '#0284C7',
    explodeOffset: [-0.64, 0.44, 0.08],
  },
  xrf_sdd_detector: {
    id: 'xrf_sdd_detector',
    nameAr: 'كاشف انجراف السيليكون (SDD)',
    nameEn: 'Silicon Drift Detector (SDD)',
    roleAr:
      'يلتقط الأشعة السينية الفلورية المميزة المنبعثة من العينة عبر نافذة بيريليم رقيقة، ويفصل طاقاتها بدقة عالية جداً لتحديد تركيزات العناصر من Na إلى U.',
    roleEn:
      'Captures characteristic fluorescent X-rays through a thin beryllium window and resolves photon energies with ~125 eV resolution to quantify elements from Na to U.',
    specsAr: 'كاشف SDD عالي الدقة • نافذة Be رقيقة • تحليل Na–U بدون إتلاف',
    specsEn: '125 eV SDD Sensor • Thin Be Window • Non-Destructive Na–U',
    accentHex: '#14B8A6',
    explodeOffset: [0.64, 0.44, 0.08],
  },
};

export const cameraPreset: Instrument3DCameraPreset = {
  viewDirection: [1.96, 1.18, 2.86],
  fovDeg: 36,
  targetHeightFill: 0.66,
  usableHeightMarginFactor: 0.94,
  targetWidthFill: 0.86,
};

function createXrfSpectrumTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 176;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#07111d';
    ctx.fillRect(0, 0, 512, 176);
    ctx.strokeStyle = 'rgba(245, 158, 11, 0.55)';
    ctx.lineWidth = 4;
    ctx.strokeRect(8, 8, 496, 160);
    ctx.fillStyle = '#f59e0b';
    ctx.fillRect(20, 22, 10, 132);
    ctx.fillStyle = '#94a3b8';
    ctx.font = 'bold 20px ui-monospace, monospace';
    ctx.fillText('ED-XRF • 50 kV / 1.0 mA', 44, 48);
    ctx.fillStyle = '#f8fafc';
    ctx.font = 'bold 28px ui-monospace, monospace';
    ctx.fillText('Fe Kα  •  Cu Kα  •  Zn Kα', 44, 86);
    ctx.beginPath();
    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 4;
    for (let x = 44; x <= 468; x += 4) {
      const t = (x - 44) / 424;
      const p1 = Math.exp(-Math.pow((t - 0.28) / 0.02, 2)) * 46;
      const p2 = Math.exp(-Math.pow((t - 0.56) / 0.022, 2)) * 38;
      const p3 = Math.exp(-Math.pow((t - 0.72) / 0.02, 2)) * 28;
      const y = 148 - p1 - p2 - p3;
      if (x === 44) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  return tex;
}

function createXrayBadgeTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 96;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#facc15';
    ctx.fillRect(0, 0, 256, 96);
    ctx.strokeStyle = '#0f172a';
    ctx.lineWidth = 8;
    ctx.strokeRect(4, 4, 248, 88);
    ctx.fillStyle = '#0f172a';
    // Trefoil radiation dot + wedges
    const cx = 48;
    const cy = 48;
    ctx.beginPath();
    ctx.arc(cx, cy, 8, 0, Math.PI * 2);
    ctx.fill();
    for (let i = 0; i < 3; i++) {
      const a0 = i * ((Math.PI * 2) / 3) - 0.45;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.arc(cx, cy, 28, a0, a0 + 0.9);
      ctx.closePath();
      ctx.fill();
    }
    ctx.fillStyle = '#facc15';
    ctx.beginPath();
    ctx.arc(cx, cy, 11, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#0f172a';
    ctx.beginPath();
    ctx.arc(cx, cy, 6, 0, Math.PI * 2);
    ctx.fill();
    ctx.font = 'bold 28px ui-monospace, monospace';
    ctx.fillText('X-RAY', 98, 46);
    ctx.font = 'bold 18px ui-monospace, monospace';
    ctx.fillText('SHIELDED', 98, 72);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  return tex;
}

/**
 * Standalone lazy-loaded procedural 3D model for `generic_xrf_analyzer`.
 * Compact shielded benchtop box with hinged top lid, yellow/black X-ray hazard badge,
 * tilted live spectrum OLED, 8-cup sample carousel, Rh X-ray tube/filter wheel, and SDD detector.
 */
export function build(): Instrument3DAssembly {
  const root = new THREE.Group();
  root.name = 'generic_xrf_analyzer_procedural';
  const handles: Instrument3DPartHandle[] = [];

  const makeBodyMat = () =>
    new THREE.MeshStandardMaterial({ color: 0xe6ecf2, roughness: 0.4, metalness: 0.16 });
  const makeNavyMat = () =>
    new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.48, metalness: 0.3 });
  const makeSlateMat = () =>
    new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.52, metalness: 0.36 });
  const makeSteelMat = () =>
    new THREE.MeshStandardMaterial({ color: 0xd4dde8, roughness: 0.2, metalness: 0.9 });
  const makeAmberMat = () =>
    new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.32, metalness: 0.34 });
  const makeTealMat = () =>
    new THREE.MeshStandardMaterial({ color: 0x0d9488, roughness: 0.32, metalness: 0.26 });

  const footH = 0.045;
  const W = 1.66;
  const H = 0.62;
  const D = 1.24;
  const topY = footH + H; // 0.665

  // 1. SHIELDED ENCLOSURE & CONTROL PANEL (FIXED)
  const encGroup = new THREE.Group();
  const footGeo = new THREE.CylinderGeometry(0.068, 0.078, footH, 14);
  const footMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.9 });
  [
    [-0.68, -0.46],
    [0.68, -0.46],
    [-0.68, 0.46],
    [0.68, 0.46],
  ].forEach(([fx, fz]) => {
    const f = new THREE.Mesh(footGeo, footMat);
    f.position.set(fx, footH / 2, fz);
    encGroup.add(f);
  });

  // Heavy square-trapezoidal lead-shielded base body
  const rearBlock = new THREE.Mesh(new THREE.BoxGeometry(W, H, 0.86), makeBodyMat());
  rearBlock.position.set(0, footH + H / 2, -0.19);
  const frontShoulder = new THREE.Mesh(new THREE.BoxGeometry(W, H - 0.14, 0.38), makeBodyMat());
  frontShoulder.position.set(0, footH + (H - 0.14) / 2, 0.43);

  // Dark recessed circular chamber lip on top deck
  const wellRim = new THREE.Mesh(
    new THREE.CylinderGeometry(0.46, 0.48, 0.06, 26),
    makeNavyMat()
  );
  wellRim.position.set(0, topY + 0.015, -0.12);
  const wellFloor = new THREE.Mesh(
    new THREE.CylinderGeometry(0.40, 0.40, 0.025, 24),
    new THREE.MeshStandardMaterial({ color: 0x0b1220, roughness: 0.7, metalness: 0.35 })
  );
  wellFloor.position.set(0, topY + 0.038, -0.12);

  // Tilted front spectrum console OLED
  const screenPivot = new THREE.Group();
  screenPivot.position.set(0.24, footH + H - 0.08, 0.48);
  screenPivot.rotation.x = -0.52;
  const bezel = new THREE.Mesh(new THREE.BoxGeometry(0.74, 0.27, 0.04), makeNavyMat());
  const screen = new THREE.Mesh(
    new THREE.PlaneGeometry(0.68, 0.22),
    new THREE.MeshBasicMaterial({ map: createXrfSpectrumTexture() })
  );
  screen.position.set(0, 0, 0.022);
  screenPivot.add(bezel, screen);

  // Yellow/Black X-Ray radiation safety warning badge on front-left deck
  const hazardBadge = new THREE.Mesh(
    new THREE.PlaneGeometry(0.38, 0.14),
    new THREE.MeshBasicMaterial({ map: createXrayBadgeTexture() })
  );
  hazardBadge.position.set(-0.50, footH + H - 0.08, 0.49);
  hazardBadge.rotation.x = -0.52;

  // Amber X-ray ON status bar along front bottom trim
  const xrayLed = new THREE.Mesh(
    new THREE.BoxGeometry(0.42, 0.026, 0.022),
    new THREE.MeshStandardMaterial({
      color: 0xfacc15,
      emissive: 0xd97706,
      emissiveIntensity: 0.72,
      roughness: 0.25,
    })
  );
  xrayLed.position.set(0, footH + 0.12, D / 2 + 0.008);

  // Teal side signature stripes
  const sideGeo = new THREE.BoxGeometry(0.022, H - 0.12, 0.74);
  const sideL = new THREE.Mesh(sideGeo, makeTealMat());
  sideL.position.set(-W / 2 - 0.008, footH + H / 2, -0.18);
  const sideR = new THREE.Mesh(sideGeo, makeTealMat());
  sideR.position.set(W / 2 + 0.008, footH + H / 2, -0.18);

  encGroup.add(
    rearBlock,
    frontShoulder,
    wellRim,
    wellFloor,
    screenPivot,
    hazardBadge,
    xrayLed,
    sideL,
    sideR
  );
  registerInstrumentPart(root, encGroup, partsMeta.xrf_shielded_enclosure, handles);

  // 2. INTERLOCKED SAMPLE CHAMBER LID (+Y, +Z)
  const lidGroup = new THREE.Group();
  const lidMain = new THREE.Mesh(new THREE.BoxGeometry(1.18, 0.16, 0.84), makeNavyMat());
  lidMain.position.set(0, topY + 0.11, -0.12);
  const lidTopCap = new THREE.Mesh(new THREE.BoxGeometry(1.06, 0.045, 0.72), makeBodyMat());
  lidTopCap.position.set(0, topY + 0.21, -0.12);
  const lidHandle = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.036, 0.068), makeAmberMat());
  lidHandle.position.set(0, topY + 0.14, 0.32);

  // Rear heavy hinge barrels
  const hingeGeo = new THREE.CylinderGeometry(0.032, 0.032, 0.14, 12);
  hingeGeo.rotateZ(Math.PI / 2);
  const hL = new THREE.Mesh(hingeGeo, makeSteelMat());
  hL.position.set(-0.36, topY + 0.06, -0.54);
  const hR = new THREE.Mesh(hingeGeo, makeSteelMat());
  hR.position.set(0.36, topY + 0.06, -0.54);

  lidGroup.add(lidMain, lidTopCap, lidHandle, hL, hR);
  registerInstrumentPart(root, lidGroup, partsMeta.xrf_interlocked_lid, handles);

  // 3. MULTI-POSITION SAMPLE CUP CAROUSEL (+Z)
  const carGroup = new THREE.Group();
  const wheel = new THREE.Mesh(
    new THREE.CylinderGeometry(0.36, 0.36, 0.038, 24),
    makeSlateMat()
  );
  wheel.position.set(0, topY + 0.068, -0.12);
  carGroup.add(wheel);

  const cupGeo = new THREE.CylinderGeometry(0.056, 0.052, 0.072, 14);
  const ringGeo = new THREE.CylinderGeometry(0.06, 0.06, 0.016, 14);
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    const cx = Math.cos(a) * 0.24;
    const cz = -0.12 + Math.sin(a) * 0.24;
    const cup = new THREE.Mesh(
      cupGeo,
      new THREE.MeshStandardMaterial({
        color: i % 2 === 0 ? 0xf8fafc : 0xfef3c7,
        roughness: 0.34,
        metalness: 0.1,
      })
    );
    cup.position.set(cx, topY + 0.12, cz);
    const collar = new THREE.Mesh(
      ringGeo,
      i === 0 ? makeAmberMat() : makeTealMat()
    );
    collar.position.set(cx, topY + 0.156, cz);
    carGroup.add(cup, collar);
  }
  registerInstrumentPart(root, carGroup, partsMeta.xrf_sample_carousel, handles);

  // 4. X-RAY TUBE & PRIMARY FILTER WHEEL (-X, +Y)
  const tubeGroup = new THREE.Group();
  const tubePivot = new THREE.Group();
  tubePivot.position.set(-0.48, footH + 0.34, -0.12);
  tubePivot.rotation.z = -0.68;
  const tubeBody = new THREE.Mesh(
    new THREE.CylinderGeometry(0.088, 0.095, 0.36, 18),
    makeSteelMat()
  );
  const hvCollar = new THREE.Mesh(
    new THREE.CylinderGeometry(0.105, 0.105, 0.048, 18),
    makeAmberMat()
  );
  hvCollar.position.y = -0.10;
  tubePivot.add(tubeBody, hvCollar);

  // Primary collimator / filter wheel with 4 metal disk inserts
  const fWheel = new THREE.Mesh(
    new THREE.CylinderGeometry(0.125, 0.125, 0.028, 18),
    makeNavyMat()
  );
  fWheel.position.set(-0.28, footH + 0.50, -0.12);
  fWheel.rotation.z = -0.68;
  [0xd4dde8, 0xd9a243, 0x0284c7, 0x94a3b8].forEach((c, i) => {
    const a = (i / 4) * Math.PI * 2;
    const disk = new THREE.Mesh(
      new THREE.CylinderGeometry(0.028, 0.028, 0.036, 10),
      new THREE.MeshStandardMaterial({ color: c, roughness: 0.25, metalness: 0.85 })
    );
    disk.position.set(Math.cos(a) * 0.068, 0, Math.sin(a) * 0.068);
    fWheel.add(disk);
  });

  tubeGroup.add(tubePivot, fWheel);
  registerInstrumentPart(root, tubeGroup, partsMeta.xrf_tube_filters, handles);

  // 5. SILICON DRIFT DETECTOR / SDD (+X, +Y)
  const sddGroup = new THREE.Group();
  const sddPivot = new THREE.Group();
  sddPivot.position.set(0.48, footH + 0.36, -0.12);
  sddPivot.rotation.z = 0.68;
  const sddCyl = new THREE.Mesh(
    new THREE.CylinderGeometry(0.062, 0.072, 0.36, 16),
    makeSteelMat()
  );
  const beTip = new THREE.Mesh(
    new THREE.CylinderGeometry(0.038, 0.044, 0.05, 14),
    makeTealMat()
  );
  beTip.position.y = 0.195;
  const peltierBox = new THREE.Mesh(new THREE.BoxGeometry(0.20, 0.16, 0.20), makeNavyMat());
  peltierBox.position.y = -0.16;
  sddPivot.add(sddCyl, beTip, peltierBox);

  sddGroup.add(sddPivot);
  registerInstrumentPart(root, sddGroup, partsMeta.xrf_sdd_detector, handles);

  root.updateMatrixWorld(true);
  const boundingBox = new THREE.Box3().setFromObject(root);
  const triangleCount = countObjectTriangles(root);

  return {
    root,
    parts: handles,
    source: 'procedural',
    triangleCount,
    boundingBox,
  };
}
