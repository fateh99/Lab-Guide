import * as THREE from 'three';
import type {
  Instrument3DAssembly,
  Instrument3DCameraPreset,
  Instrument3DPartHandle,
  Instrument3DPartMetadata,
} from '../../types/instrument3DModel';
import { countObjectTriangles, registerInstrumentPart } from '../instrument3DGlbLoader';

export const partsMeta: Record<string, Instrument3DPartMetadata> = {
  fz_stirrer_console: {
    id: 'fz_stirrer_console',
    nameAr: 'قاعدة التحريك المغناطيسي السداسية وإطار التثبيت',
    nameEn: '6-Position Stirrer Console & Cell Frame',
    roleAr:
      'منصة تحريك مغناطيسي متزامنة بستة مواضع تضمن تجانس المحلول المستقبل أسفل الغشاء طوال تجارب التحرر (IVRT) والنفاذية الجلدية (IVPT).',
    roleEn:
      'Synchronized 6-position magnetic stirrer deck and rigid stainless cell holder keeping receptor media fully homogeneous during IVRT/IVPT.',
    specsAr: '6 مواضع تحريك مغناطيسي • سرعة متزامنة • إطار تثبيت',
    specsEn: '6-Cell Magnetic Stirrer • Sync RPM • Rigid Frame',
    accentHex: '#1E293B',
    explodeOffset: [0, 0, 0],
  },
  fz_receptor_chambers: {
    id: 'fz_receptor_chambers',
    nameAr: 'الحجرات السفلية المغلّفة بالماء وأذرع السحب الجانبية',
    nameEn: '6 Jacketed Receptor Chambers & Sampling Arms',
    roleAr:
      'ست حجرات زجاجية مزدوجة الجدران يحيط بها غلاف مائي دافئ (32.0 °C) مع أذرع سحب جانبية مائلة لأخذ العينات وإعادة التعويض دون فقاعات.',
    roleEn:
      'Six water-jacketed glass receptor compartments warmed to skin-surface 32.0 °C, each with an angled side arm for bubble-free sampling.',
    specsAr: 'غلاف مائي 32.0 °C • أذرع سحب مائلة • زجاج بوروسيليكات',
    specsEn: '32.0 °C Water Jackets • Angled Sample Arms • 6 Cells',
    accentHex: '#38BDF8',
    explodeOffset: [0, 0, 0.30],
  },
  fz_membranes_clamps: {
    id: 'fz_membranes_clamps',
    nameAr: 'أغشية الانتشار الدائرية وحلقات المشبك المعدنية',
    nameEn: 'Synthetic/Skin Membranes & Clamp Rings',
    roleAr:
      'أغشية صناعية مسامية أو مقاطع جلدية معيارية تُثبَّت بإحكام بين حجرتي المانح والمستقبل عبر حلقات مشابك معدنية مانعة للتسرب.',
    roleEn:
      'Porous synthetic membranes or excised skin disks clamped tightly between donor and receptor chambers by stainless locking rings.',
    specsAr: 'أغشية IVRT/IVPT • مشابك إحكام فولاذية • مساحة انتشار ثابتة',
    specsEn: 'Synthetic/Skin Disks • Clamp Rings • Fixed Area',
    accentHex: '#0D9488',
    explodeOffset: [0, 0.24, 0],
  },
  fz_donor_chambers: {
    id: 'fz_donor_chambers',
    nameAr: 'الحجرات العلوية للمانح وأغطيتها ومحلول الكريم/الجل',
    nameEn: '6 Donor Chambers, Caps & Semisolid Dose',
    roleAr:
      'أسطوانات زجاجية علوية تحتوي جرعة المستحضر الموضعي (كريم / جل / مرهم) فوق الغشاء مع أغطية تقليل التبخّر للتحكم في الإطباق.',
    roleEn:
      'Upper glass donor compartments holding controlled semisolid doses (cream/gel/ointment) topped by occlusion caps to limit evaporation.',
    specsAr: 'جرعات موضعية معيارية • أغطية إطباق • فحص 6 عينات',
    specsEn: 'Semisolid Dose Cups • Occlusion Caps • 6 Stations',
    accentHex: '#06B6D4',
    explodeOffset: [0, 0.44, 0.14],
  },
  fz_heater_manifold: {
    id: 'fz_heater_manifold',
    nameAr: 'وحدة تسخين وتدوير الماء 32 °C وأنابيب التوزيع',
    nameEn: '32 °C Heater Circulator & Water Manifold',
    roleAr:
      'وحدة تسخين جانبية تضخ الماء الدافئ عبر مشعب سيليكون متفرع نحو أغلفة الخلايا الستة للحفاظ على حرارة سطح الجلد القياسية 32.0 °C.',
    roleEn:
      'Side thermal circulator routing 32.0 °C water through silicone manifold tubing into all six cell jackets to mimic skin surface temp.',
    specsAr: 'ثبات 32.0 ± 0.5 °C • مشعب توزيع مائي • أنابيب سيليكون',
    specsEn: '32.0 ± 0.5 °C Circulator • Silicone Manifold',
    accentHex: '#F59E0B',
    explodeOffset: [-0.30, 0.18, 0.0],
  },
  fz_touchscreen_manifold: {
    id: 'fz_touchscreen_manifold',
    nameAr: 'شاشة التحكم ومضخة أخذ العينات',
    nameEn: 'Touchscreen & Sampling Manifold',
    roleAr:
      'لوحة تحكم رقمية أمامية تضبط الحرارة وسرعة التحريك ومواعيد السحب، متصلة بمضخة أخذ عينات حقنية متزامنة.',
    roleEn:
      'Front control display governing skin-temp setpoint, stirrer RPM, and automated pull intervals connected to the sampling manifold.',
    specsAr: '32.0 °C / 600 RPM • سحب عينات آلي • USP <1724>',
    specsEn: '32.0 °C / 600 RPM • Auto-Sample • USP <1724>',
    accentHex: '#0284C7',
    explodeOffset: [0.30, 0.06, 0.34],
  },
};

export const cameraPreset: Instrument3DCameraPreset = {
  viewDirection: [1.80, 1.04, 3.0],
  fovDeg: 36,
  targetHeightFill: 0.65,
  usableHeightMarginFactor: 0.94,
  targetWidthFill: 0.86,
};

function createFranzScreenTexture(): THREE.CanvasTexture {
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
    ctx.font = 'bold 16px ui-monospace, monospace';
    ctx.fillText('FRANZ DIFFUSION  •  IVRT / IVPT', 42, 42);

    ctx.fillStyle = '#fbbf24';
    ctx.font = 'bold 46px ui-monospace, monospace';
    ctx.fillText('32.0°C', 42, 106);

    ctx.fillStyle = '#38bdf8';
    ctx.font = 'bold 42px ui-monospace, monospace';
    ctx.fillText('600', 274, 104);
    ctx.font = 'bold 20px ui-monospace, monospace';
    ctx.fillStyle = '#2dd4bf';
    ctx.fillText('RPM', 376, 102);

    ctx.fillStyle = '#10b981';
    ctx.font = 'bold 16px ui-monospace, monospace';
    ctx.fillText('● 6 CELLS ACTIVE  •  USP <1724>', 42, 148);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  return tex;
}

export function build(): Instrument3DAssembly {
  const root = new THREE.Group();
  root.name = 'generic_franz_diffusion_tester_procedural';
  const handles: Instrument3DPartHandle[] = [];

  const bodySilver = new THREE.MeshStandardMaterial({ color: 0xdce5ee, roughness: 0.28, metalness: 0.6 });
  const navyMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.42, metalness: 0.32 });
  const slateMat = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.46, metalness: 0.36 });
  const steelMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.18, metalness: 0.9 });
  const tealMat = new THREE.MeshStandardMaterial({ color: 0x0d9488, roughness: 0.28, metalness: 0.22 });
  const cyanMat = new THREE.MeshStandardMaterial({ color: 0x06b6d4, roughness: 0.28, metalness: 0.22 });
  const amberMat = new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.32, metalness: 0.2 });
  const creamMat = new THREE.MeshStandardMaterial({ color: 0xfef3c7, roughness: 0.46, metalness: 0.02 });
  const memMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.6, metalness: 0.04 });
  const rubberMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.9 });
  const cellGlass = new THREE.MeshStandardMaterial({
    color: 0xdbeafe,
    transparent: true,
    opacity: 0.42,
    roughness: 0.08,
    depthWrite: false,
    side: THREE.DoubleSide,
  });
  const waterMat = new THREE.MeshStandardMaterial({
    color: 0x38bdf8,
    transparent: true,
    opacity: 0.36,
    roughness: 0.12,
    depthWrite: false,
  });

  const footH = 0.036;
  const xs = [-0.28, 0.04, 0.36];
  const zs = [0.16, -0.14];

  // 1. 6-POSITION STIRRER CONSOLE & CELL FRAME (FIXED)
  const baseGroup = new THREE.Group();
  [
    [-0.50, -0.32],
    [0.50, -0.32],
    [-0.50, 0.32],
    [0.50, 0.32],
  ].forEach(([fx, fz]) => {
    const f = new THREE.Mesh(new THREE.CylinderGeometry(0.046, 0.054, footH, 12), rubberMat);
    f.position.set(fx, footH / 2, fz);
    baseGroup.add(f);
  });
  const consoleBase = new THREE.Mesh(new THREE.BoxGeometry(1.20, 0.22, 0.76), navyMat);
  consoleBase.position.set(0.04, footH + 0.11, 0);
  const topDeck = new THREE.Mesh(new THREE.BoxGeometry(1.18, 0.04, 0.74), bodySilver);
  topDeck.position.set(0.04, footH + 0.23, 0);
  const tealStrip = new THREE.Mesh(new THREE.BoxGeometry(1.20, 0.024, 0.76), tealMat);
  tealStrip.position.set(0.04, footH + 0.21, 0);

  // 6 magnetic stirrer ring seats
  zs.forEach((cz) => {
    xs.forEach((cx) => {
      const seat = new THREE.Mesh(new THREE.CylinderGeometry(0.095, 0.098, 0.02, 18), slateMat);
      seat.position.set(cx, footH + 0.258, cz);
      baseGroup.add(seat);
    });
  });
  baseGroup.add(consoleBase, topDeck, tealStrip);
  registerInstrumentPart(root, baseGroup, partsMeta.fz_stirrer_console, handles);

  // 2. 6 JACKETED RECEPTOR CHAMBERS & SAMPLING ARMS (+Z)
  const recGroup = new THREE.Group();
  const rY = footH + 0.27;
  zs.forEach((cz) => {
    xs.forEach((cx) => {
      const jacket = new THREE.Mesh(new THREE.CylinderGeometry(0.088, 0.082, 0.25, 16), cellGlass);
      jacket.position.set(cx, rY + 0.125, cz);
      const fluid = new THREE.Mesh(new THREE.CylinderGeometry(0.068, 0.064, 0.20, 14), waterMat);
      fluid.position.set(cx, rY + 0.11, cz);
      // Signature angled side sampling arm
      const arm = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.15, 8), cellGlass);
      arm.position.set(cx + 0.092, rY + 0.145, cz + 0.02);
      arm.rotation.z = -0.52;
      const armCap = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 0.02, 8), cyanMat);
      armCap.position.set(cx + 0.128, rY + 0.21, cz + 0.02);
      recGroup.add(jacket, fluid, arm, armCap);
    });
  });
  registerInstrumentPart(root, recGroup, partsMeta.fz_receptor_chambers, handles);

  // 3. MEMBRANES & CLAMP RINGS (+Y)
  const memGroup = new THREE.Group();
  const mY = rY + 0.265;
  zs.forEach((cz) => {
    xs.forEach((cx) => {
      const membrane = new THREE.Mesh(new THREE.CylinderGeometry(0.072, 0.072, 0.012, 16), memMat);
      membrane.position.set(cx, mY, cz);
      const clamp = new THREE.Mesh(new THREE.TorusGeometry(0.086, 0.015, 8, 18), steelMat);
      clamp.rotation.x = Math.PI / 2;
      clamp.position.set(cx, mY, cz);
      memGroup.add(membrane, clamp);
    });
  });
  registerInstrumentPart(root, memGroup, partsMeta.fz_membranes_clamps, handles);

  // 4. 6 DONOR CHAMBERS, CAPS & SEMISOLID DOSE (+Y, +Z)
  const donorGroup = new THREE.Group();
  const dY = mY + 0.016;
  zs.forEach((cz) => {
    xs.forEach((cx) => {
      const donor = new THREE.Mesh(new THREE.CylinderGeometry(0.068, 0.072, 0.16, 16), cellGlass);
      donor.position.set(cx, dY + 0.08, cz);
      const cream = new THREE.Mesh(new THREE.CylinderGeometry(0.056, 0.058, 0.052, 14), creamMat);
      cream.position.set(cx, dY + 0.032, cz);
      const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.072, 0.072, 0.026, 16), tealMat);
      cap.position.set(cx, dY + 0.172, cz);
      donorGroup.add(donor, cream, cap);
    });
  });
  registerInstrumentPart(root, donorGroup, partsMeta.fz_donor_chambers, handles);

  // 5. 32 °C HEATER CIRCULATOR & WATER MANIFOLD (-X, +Y)
  const heatGroup = new THREE.Group();
  const circ = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.42, 0.34), navyMat);
  circ.position.set(-0.56, footH + 0.46, -0.06);
  const circCap = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.032, 0.36), amberMat);
  circCap.position.set(-0.56, footH + 0.67, -0.06);
  const manBar = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.86, 10), cyanMat);
  manBar.rotation.z = Math.PI / 2;
  manBar.position.set(0.02, rY + 0.08, -0.32);
  heatGroup.add(circ, circCap, manBar);
  registerInstrumentPart(root, heatGroup, partsMeta.fz_heater_manifold, handles);

  // 6. TOUCHSCREEN & SAMPLING MANIFOLD (+X, +Z)
  const uiGroup = new THREE.Group();
  const scrPivot = new THREE.Group();
  scrPivot.position.set(0.06, footH + 0.125, 0.405);
  scrPivot.rotation.x = -0.32;
  const bezel = new THREE.Mesh(new THREE.BoxGeometry(0.72, 0.19, 0.042), navyMat);
  const lcd = new THREE.Mesh(
    new THREE.PlaneGeometry(0.64, 0.155),
    new THREE.MeshBasicMaterial({ map: createFranzScreenTexture() })
  );
  lcd.position.set(0, 0, 0.023);
  scrPivot.add(bezel, lcd);
  uiGroup.add(scrPivot);
  registerInstrumentPart(root, uiGroup, partsMeta.fz_touchscreen_manifold, handles);

  root.updateMatrixWorld(true);
  const boundingBox = new THREE.Box3().setFromObject(root);
  const triangleCount = countObjectTriangles(root);

  return { root, parts: handles, source: 'procedural', triangleCount, boundingBox };
}
