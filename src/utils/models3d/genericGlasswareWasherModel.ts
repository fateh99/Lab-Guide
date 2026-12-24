import * as THREE from 'three';
import type {
  Instrument3DAssembly,
  Instrument3DCameraPreset,
  Instrument3DPartHandle,
  Instrument3DPartMetadata,
} from '../../types/instrument3DModel';
import { countObjectTriangles, registerInstrumentPart } from '../instrument3DGlbLoader';

export const partsMeta: Record<string, Instrument3DPartMetadata> = {
  gw_outer_chamber: {
    id: 'gw_outer_chamber',
    nameAr: 'الهيكل الخارجي وحجرة الغسيل من الفولاذ المقاوم للصدأ',
    nameEn: 'Outer Shell & Washing Chamber',
    roleAr:
      'خزانة صناعية رأسية من الفولاذ غير القابل للصدأ تعزل الحرارة والصوت وتضم حجرة غسيل عميقة مقاومة للمنظفات القلوية والحمضية.',
    roleEn:
      'Tall stainless steel enclosure dampening sound and heat around a seamless corrosion-resistant washing chamber rated for alkaline/acid cycles.',
    specsAr: 'فولاذ 316 مصقول • عزل حراري/صوتي • توصيلات ماء خلفية',
    specsEn: '316 Stainless Chamber • Acoustic Insulation • Rear Ports',
    accentHex: '#1E293B',
    explodeOffset: [0, 0, 0],
  },
  gw_front_door: {
    id: 'gw_front_door',
    nameAr: 'الباب الأمامي ونافذة المعاينة الزجاجية',
    nameEn: 'Front Hinged Door & Viewing Window',
    roleAr:
      'باب أمامي مفصلي محكم الإغلاق يضم نافذة زجاجية مربعة لمتابعة دورة الغسيل والرش دون فتح الحجرة أو تسرب البخار الساخن.',
    roleEn:
      'Sealed hinged front door featuring a large square tempered window for visual cycle monitoring without venting hot wash steam.',
    specsAr: 'قفل أمان متشابك • نافذة مزدوجة • مقبض فيروزي عريض',
    specsEn: 'Interlocked Door • Tempered Window • Wide Grab Bar',
    accentHex: '#38BDF8',
    explodeOffset: [0, 0, 0.44],
  },
  gw_injector_racks: {
    id: 'gw_injector_racks',
    nameAr: 'الرف العلوي والسفلي بفوهات الحقن والزجاجيات',
    nameEn: 'Upper/Lower Injector Racks & Glassware',
    roleAr:
      'رفان منزلقان مزودان بفوهات حقن عمودية تدفع الماء والمنظف مباشرة داخل أعناق القوارير الحجمية ودوارق إرلنماير والمخابير.',
    roleEn:
      'Twin sliding stainless racks lined with hollow vertical injector jets flushing directly inside volumetric flasks, beakers, and cylinders.',
    specsAr: 'رفان قابلان للسحب • فوهات حقن داخلية • تنظيف شامل للزجاجيات',
    specsEn: 'Dual Sliding Racks • Vertical Injectors • Lab Glassware',
    accentHex: '#06B6D4',
    explodeOffset: [-0.36, 0.0, 0.44],
  },
  gw_spray_arms: {
    id: 'gw_spray_arms',
    nameAr: 'أذرع الرش الدوّارة ومضخة التدوير',
    nameEn: 'Rotary Spray Arms & Circulation Pump',
    roleAr:
      'تدفع مضخة التدوير عالية التدفق الماء الساخن عبر ذراعي رش دوّارين علوي وسفلي لتغطية الأسطح الخارجية للزجاجيات بزاوية 360°.',
    roleEn:
      'High-flow circulation pump driving twin upper and lower rotary spray arms for complete 360° exterior glassware rinsing.',
    specsAr: 'مضخة تدوير عالية الكفاءة • ذراعان دوّاران • تغطية كاملة',
    specsEn: 'High-Flow Pump • Twin Rotary Arms • 360° Coverage',
    accentHex: '#64748B',
    explodeOffset: [0.34, 0.04, 0.40],
  },
  gw_drying_hepa: {
    id: 'gw_drying_hepa',
    nameAr: 'وحدة التجفيف بالهواء الساخن ومرشح HEPA',
    nameEn: 'Hot-Air Drying Blower & HEPA Filter',
    roleAr:
      'مروحة ومنظومة تسخين تدفع هواءً ساخناً مُنقّى عبر مرشح HEPA داخل حجرة الغسيل وفوهات الحقن لتجفيف الزجاجيات دون بقع أو غبار.',
    roleEn:
      'Heated air blower pushing HEPA-filtered air through the chamber and injector nozzles for rapid spot-free, particle-free glassware drying.',
    specsAr: 'تجفيف هواء ساخن • ترشيح HEPA • منع البقع المائية',
    specsEn: 'Hot-Air Blower • HEPA Filtered • Spot-Free Dry',
    accentHex: '#0D9488',
    explodeOffset: [0, 0.36, -0.06],
  },
  gw_control_detergent: {
    id: 'gw_control_detergent',
    nameAr: 'لوحة التحكم وخزانات مواد التنظيف والمعادلة',
    nameEn: 'Control Console & Detergent Dosing Drawers',
    roleAr:
      'واجهة رقمية علوية تعرض حرارة الغسيل والتجفيف (85 °C / Drying) مع درج جرعات مزدوج للصابون القلوي ومحلول المعادلة الحمضي.',
    roleEn:
      'Upper digital control header displaying wash temperature and drying stage (85 °C / Drying) paired with dual detergent/neutralizer dosing drawers.',
    specsAr: '85 °C / Drying • جرعات تلقائية • برامج غسيل مخبرية',
    specsEn: '85 °C / Drying • Auto-Dosing Drawers • Preset Cycles',
    accentHex: '#F59E0B',
    explodeOffset: [0.30, 0.20, 0.34],
  },
};

export const cameraPreset: Instrument3DCameraPreset = {
  viewDirection: [1.84, 0.80, 3.05],
  fovDeg: 36,
  targetHeightFill: 0.66,
  usableHeightMarginFactor: 0.94,
  targetWidthFill: 0.85,
};

function createWasherScreenTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 160;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#071422';
    ctx.fillRect(0, 0, 512, 160);
    ctx.strokeStyle = '#0d9488';
    ctx.lineWidth = 4;
    ctx.strokeRect(8, 8, 496, 144);

    ctx.fillStyle = '#06b6d4';
    ctx.fillRect(20, 20, 10, 120);

    ctx.fillStyle = '#94a3b8';
    ctx.font = 'bold 17px ui-monospace, monospace';
    ctx.fillText('GLASSWARE WASHER  •  HEPA DRY', 44, 42);

    ctx.fillStyle = '#38bdf8';
    ctx.font = 'bold 52px ui-monospace, monospace';
    ctx.fillText('85 °C', 44, 106);

    ctx.fillStyle = '#2dd4bf';
    ctx.font = 'bold 30px ui-monospace, monospace';
    ctx.fillText('DRYING', 258, 96);

    ctx.fillStyle = '#fbbf24';
    ctx.font = 'bold 17px ui-monospace, monospace';
    ctx.fillText('CYCLE: LAB-VOL  •  08:20 LEFT', 44, 138);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  return tex;
}

export function build(): Instrument3DAssembly {
  const root = new THREE.Group();
  root.name = 'generic_glassware_washer_procedural';
  const handles: Instrument3DPartHandle[] = [];

  const steelMat = new THREE.MeshStandardMaterial({ color: 0xd3dce6, roughness: 0.25, metalness: 0.78 });
  const innerSteel = new THREE.MeshStandardMaterial({ color: 0x94a3b8, roughness: 0.28, metalness: 0.84 });
  const navyMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.42, metalness: 0.32 });
  const slateMat = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.46, metalness: 0.36 });
  const tealMat = new THREE.MeshStandardMaterial({ color: 0x0d9488, roughness: 0.28, metalness: 0.24 });
  const cyanMat = new THREE.MeshStandardMaterial({ color: 0x06b6d4, roughness: 0.28, metalness: 0.22 });
  const amberMat = new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.32, metalness: 0.2 });
  const blueMat = new THREE.MeshStandardMaterial({ color: 0x0284c7, roughness: 0.3, metalness: 0.22 });
  const whiteMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.48, metalness: 0.04 });
  const rubberMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.9 });
  const glassMat = new THREE.MeshStandardMaterial({
    color: 0xdbeafe,
    transparent: true,
    opacity: 0.34,
    roughness: 0.08,
    depthWrite: false,
  });
  const flaskGlass = new THREE.MeshStandardMaterial({
    color: 0xe0f2fe,
    transparent: true,
    opacity: 0.56,
    roughness: 0.08,
    depthWrite: false,
  });

  const footH = 0.036;
  const W = 0.98;
  const D = 0.80;
  const H = 1.48;

  // 1. OUTER SHELL & WASHING CHAMBER (FIXED)
  const shellGroup = new THREE.Group();
  [
    [-0.38, -0.30],
    [0.38, -0.30],
    [-0.38, 0.30],
    [0.38, 0.30],
  ].forEach(([fx, fz]) => {
    const f = new THREE.Mesh(new THREE.CylinderGeometry(0.044, 0.052, footH, 12), rubberMat);
    f.position.set(fx, footH / 2, fz);
    shellGroup.add(f);
  });

  const kick = new THREE.Mesh(new THREE.BoxGeometry(W, 0.14, D), navyMat);
  kick.position.set(0, footH + 0.07, 0);

  const wallT = 0.06;
  const chamberBaseY = footH + 0.24;
  const chamberH = 0.98;
  const bottomBlock = new THREE.Mesh(new THREE.BoxGeometry(W, 0.10, D), steelMat);
  bottomBlock.position.set(0, footH + 0.19, 0);

  const leftW = new THREE.Mesh(new THREE.BoxGeometry(wallT, chamberH, D), steelMat);
  leftW.position.set(-W / 2 + wallT / 2, chamberBaseY + chamberH / 2, 0);
  const rightW = new THREE.Mesh(new THREE.BoxGeometry(wallT, chamberH, D), steelMat);
  rightW.position.set(W / 2 - wallT / 2, chamberBaseY + chamberH / 2, 0);
  const backW = new THREE.Mesh(new THREE.BoxGeometry(W - wallT * 2, chamberH, wallT), innerSteel);
  backW.position.set(0, chamberBaseY + chamberH / 2, -D / 2 + wallT / 2);

  const topDeck = new THREE.Mesh(new THREE.BoxGeometry(W, 0.24, D), navyMat);
  topDeck.position.set(0, chamberBaseY + chamberH + 0.12, 0);
  const topTrim = new THREE.Mesh(new THREE.BoxGeometry(W + 0.02, 0.028, D + 0.02), tealMat);
  topTrim.position.set(0, footH + H - 0.014, 0);

  shellGroup.add(kick, bottomBlock, leftW, rightW, backW, topDeck, topTrim);
  registerInstrumentPart(root, shellGroup, partsMeta.gw_outer_chamber, handles);

  // 2. FRONT HINGED DOOR & VIEWING WINDOW (+Z)
  const doorGroup = new THREE.Group();
  const dZ = D / 2 + 0.018;
  const dH = chamberH - 0.02;
  const dY = chamberBaseY + dH / 2;

  // Frame built from 4 bars around viewing window
  const topBar = new THREE.Mesh(new THREE.BoxGeometry(W - 0.04, 0.16, 0.04), steelMat);
  topBar.position.set(0, dY + dH / 2 - 0.08, dZ);
  const botBar = new THREE.Mesh(new THREE.BoxGeometry(W - 0.04, 0.18, 0.04), steelMat);
  botBar.position.set(0, dY - dH / 2 + 0.09, dZ);
  const sideL = new THREE.Mesh(new THREE.BoxGeometry(0.15, dH - 0.34, 0.04), steelMat);
  sideL.position.set(-W / 2 + 0.095, dY - 0.01, dZ);
  const sideR = sideL.clone();
  sideR.position.x = W / 2 - 0.095;

  const winPane = new THREE.Mesh(new THREE.BoxGeometry(W - 0.34, dH - 0.34, 0.016), glassMat);
  winPane.position.set(0, dY - 0.01, dZ);
  const winBezel = new THREE.Mesh(new THREE.BoxGeometry(W - 0.31, 0.022, 0.044), navyMat);
  winBezel.position.set(0, dY + dH / 2 - 0.165, dZ);
  const grabHandle = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.032, 0.048), tealMat);
  grabHandle.position.set(0, dY + dH / 2 - 0.06, dZ + 0.042);

  doorGroup.add(topBar, botBar, sideL, sideR, winPane, winBezel, grabHandle);
  registerInstrumentPart(root, doorGroup, partsMeta.gw_front_door, handles);

  // 3. UPPER/LOWER INJECTOR RACKS & GLASSWARE (-X, +Z)
  const racksGroup = new THREE.Group();
  [chamberBaseY + 0.16, chamberBaseY + 0.56].forEach((ry, level) => {
    const frameF = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.018, 0.018), innerSteel);
    frameF.position.set(0, ry, 0.24);
    const frameB = frameF.clone();
    frameB.position.z = -0.22;
    const frameL = new THREE.Mesh(new THREE.BoxGeometry(0.018, 0.018, 0.48), innerSteel);
    frameL.position.set(-0.37, ry, 0.01);
    const frameR = frameL.clone();
    frameR.position.x = 0.37;
    racksGroup.add(frameF, frameB, frameL, frameR);

    [-0.22, 0, 0.22].forEach((gx, i) => {
      // Injector nozzle post
      const jet = new THREE.Mesh(new THREE.CylinderGeometry(0.01, 0.012, 0.18, 8), cyanMat);
      jet.position.set(gx, ry + 0.09, 0.02 + (i % 2 === 0 ? -0.05 : 0.05));
      // Inverted volumetric/Erlenmeyer flask over nozzle
      const fBody = new THREE.Mesh(new THREE.CylinderGeometry(0.072, 0.032, 0.17, 14), flaskGlass);
      fBody.position.set(gx, ry + 0.19, jet.position.z);
      const fNeck = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.026, 0.08, 10), flaskGlass);
      fNeck.position.set(gx, ry + 0.08, jet.position.z);
      if (level === 0 || i !== 1) racksGroup.add(jet, fBody, fNeck);
    });
  });
  registerInstrumentPart(root, racksGroup, partsMeta.gw_injector_racks, handles);

  // 4. ROTARY SPRAY ARMS & CIRCULATION PUMP (+X, +Z)
  const sprayGroup = new THREE.Group();
  [chamberBaseY + 0.08, chamberBaseY + 0.48].forEach((ay, idx) => {
    const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.036, 0.04, 12), slateMat);
    hub.position.set(0, ay, 0.01);
    const arm = new THREE.Mesh(new THREE.BoxGeometry(0.66, 0.022, 0.044), steelMat);
    arm.position.set(0, ay, 0.01);
    arm.rotation.y = idx === 0 ? 0.3 : -0.45;
    sprayGroup.add(hub, arm);
  });
  const pump = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.095, 0.16, 16), slateMat);
  pump.rotation.z = Math.PI / 2;
  pump.position.set(0.24, footH + 0.16, -0.06);
  sprayGroup.add(pump);
  registerInstrumentPart(root, sprayGroup, partsMeta.gw_spray_arms, handles);

  // 5. HOT-AIR DRYING BLOWER & HEPA FILTER (+Y)
  const dryGroup = new THREE.Group();
  const topY = footH + H;
  const blower = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 0.16, 18), slateMat);
  blower.rotation.z = Math.PI / 2;
  blower.position.set(-0.22, topY + 0.09, -0.08);
  const hepaFrame = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.14, 0.28), tealMat);
  hepaFrame.position.set(0.18, topY + 0.075, -0.06);
  const hepaMedia = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.12, 0.22), whiteMat);
  hepaMedia.position.set(0.18, topY + 0.09, -0.06);
  dryGroup.add(blower, hepaFrame, hepaMedia);
  registerInstrumentPart(root, dryGroup, partsMeta.gw_drying_hepa, handles);

  // 6. CONTROL CONSOLE & DETERGENT DOSING DRAWERS (+X, +Y)
  const ctrlGroup = new THREE.Group();
  const scrFace = new THREE.Mesh(
    new THREE.PlaneGeometry(0.56, 0.155),
    new THREE.MeshBasicMaterial({ map: createWasherScreenTexture() })
  );
  scrFace.position.set(-0.08, chamberBaseY + chamberH + 0.12, D / 2 + 0.008);
  [-0.01, 0.07].forEach((bx, i) => {
    const btn = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.02, 12), i === 0 ? tealMat : amberMat);
    btn.rotation.x = Math.PI / 2;
    btn.position.set(0.28 + bx, chamberBaseY + chamberH + 0.12, D / 2 + 0.01);
    ctrlGroup.add(btn);
  });

  // Lower detergent & neutralizer drawer tanks
  const detBlue = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.11, 0.045), blueMat);
  detBlue.position.set(-0.20, footH + 0.07, D / 2 + 0.012);
  const detAmber = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.11, 0.045), amberMat);
  detAmber.position.set(0.20, footH + 0.07, D / 2 + 0.012);

  ctrlGroup.add(scrFace, detBlue, detAmber);
  registerInstrumentPart(root, ctrlGroup, partsMeta.gw_control_detergent, handles);

  root.updateMatrixWorld(true);
  const boundingBox = new THREE.Box3().setFromObject(root);
  const triangleCount = countObjectTriangles(root);

  return { root, parts: handles, source: 'procedural', triangleCount, boundingBox };
}
