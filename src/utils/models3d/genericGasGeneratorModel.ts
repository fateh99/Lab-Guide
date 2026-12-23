import * as THREE from 'three';
import type {
  Instrument3DAssembly,
  Instrument3DCameraPreset,
  Instrument3DPartHandle,
  Instrument3DPartMetadata,
} from '../../types/instrument3DModel';
import { countObjectTriangles, registerInstrumentPart } from '../instrument3DGlbLoader';

export const partsMeta: Record<string, Instrument3DPartMetadata> = {
  gg_stack_frame: {
    id: 'gg_stack_frame',
    nameAr: 'الهيكل الحامل ووحدة إمداد الطاقة والتبريد',
    nameEn: 'Stack Frame & Cooling/Power Base',
    roleAr:
      'إطار صناعي متين قابل للتكديس يرتكز على قاعدة مزوّدة بمصدر طاقة عالي الاستقرار ومراوح تبريد لإدارة الحرارة المتولدة أثناء العمل المتواصل.',
    roleEn:
      'Modular industrial stack chassis anchored by a regulated power-supply and forced-air cooling base engineered for 24/7 operation.',
    specsAr: 'هيكل وحدات متراص • تبريد نشط مستمر • أرجل تثبيت ثقيلة',
    specsEn: 'Modular Stack Base • 24/7 Cooling • Heavy Feet',
    accentHex: '#1E293B',
    explodeOffset: [0, 0, 0],
  },
  gg_h2_pem_module: {
    id: 'gg_h2_pem_module',
    nameAr: 'وحدة توليد الهيدروجين وخزان الماء (H₂ PEM)',
    nameEn: 'PEM Hydrogen Module & Deionized Water Tank',
    roleAr:
      'تُحلّل الماء منزوع الأيونات عبر غشاء تبادل بروتوني (PEM) لتوليد هيدروجين فائق النقاء لتشغيل كاشف FID دون الحاجة لأسطوانات مضغوطة.',
    roleEn:
      'Splits deionized water across a Proton Exchange Membrane cell stack to deliver ultra-high-purity H₂ safely on demand without cylinders.',
    specsAr: 'لون فيروزي مميّز • خزان ماء مقطر شفاف • نقاء 99.9995%',
    specsEn: 'Teal H₂ Module • Sight DI-Water Tank • 99.9995% Purity',
    accentHex: '#0D9488',
    explodeOffset: [0, 0.36, 0],
  },
  gg_n2_psa_module: {
    id: 'gg_n2_psa_module',
    nameAr: 'وحدة توليد النيتروجين بأعمدة PSA',
    nameEn: 'PSA Nitrogen Generator & Molecular Sieve Columns',
    roleAr:
      'تفصل النيتروجين عن الأكسجين باستخدام عمودين متناوبين من المنخل الجزيئي الكربوني عبر تقنية الامتزاز بتأرجح الضغط (PSA).',
    roleEn:
      'Dual alternating carbon molecular-sieve columns using Pressure Swing Adsorption to supply dry high-purity N₂ carrier and make-up gas.',
    specsAr: 'لون كحلي/أزرق • عمودان PSA متناوبان • تجفيف مستمر',
    specsEn: 'Blue N₂ Module • Twin PSA Columns • Continuous Flow',
    accentHex: '#0284C7',
    explodeOffset: [0, 0, 0.38],
  },
  gg_zero_air_module: {
    id: 'gg_zero_air_module',
    nameAr: 'وحدة الهواء الصفري والمحوّل الحفاز',
    nameEn: 'Catalytic Zero-Air Module',
    roleAr:
      'تمرّر الهواء المضغوط عبر مفاعل حفاز مسخّن لأكسدة الهيدروكربونات وأول أكسيد الكربون وإنتاج هواء مرجعي خالٍ من الشوائب لكاشفات اللهب.',
    roleEn:
      'Heated platinum-catalyst furnace oxidizing trace hydrocarbons and CO to produce hydrocarbon-free Zero-Air for flame detectors.',
    specsAr: 'لون رمادي/عنبري • مفاعل حفاز مسخّن • أقل من 0.1 ppm THC',
    specsEn: 'Amber Air Module • Catalytic Furnace • < 0.1 ppm THC',
    accentHex: '#F59E0B',
    explodeOffset: [-0.36, 0.0, 0.32],
  },
  gg_compressor_dryer: {
    id: 'gg_compressor_dryer',
    nameAr: 'وحدة الضاغط الداخلي ومجفف الغاز',
    nameEn: 'Internal Oil-Free Compressor & Air Dryer',
    roleAr:
      'ضاغط هواء مزدوج خالٍ تماماً من الزيت يغذّي وحدتي النيتروجين والهواء الصفري مع مجفف غشائي لإزالة الرطوبة قبل التوليد.',
    roleEn:
      'Integrated oil-free twin-head compressor supplying N₂ and Zero-Air modules through a moisture-rejecting membrane air dryer.',
    specsAr: 'ضاغط خالٍ من الزيت • مجفف غشائي • عزل اهتزاز',
    specsEn: 'Oil-Free Compressor • Membrane Dryer • Vibration Mount',
    accentHex: '#64748B',
    explodeOffset: [0.34, 0.16, 0.14],
  },
  gg_status_outlets: {
    id: 'gg_status_outlets',
    nameAr: 'شاشة الحالة ومنافذ مخارج الغاز والمنظّمات',
    nameEn: 'Status Monitor & Pressure Regulator Outlets',
    roleAr:
      'واجهة رقمية تعرض ضغط ومعدل تدفق الغازات الثلاثة معاً، ومخارج جانبية ملوّنة بصمامات تنظيم دقيقة لكل غاز.',
    roleEn:
      'Unified digital monitor displaying live H₂, N₂, and Zero-Air pressures alongside color-coded side regulator outlet bulkheads.',
    specsAr: 'H₂ 6.0 / N₂ 8.0 / AIR 5.5 bar • مخارج ملوّنة معيارية',
    specsEn: 'H₂ / N₂ / Air Readouts • Regulated Outlet Ports',
    accentHex: '#06B6D4',
    explodeOffset: [0.34, 0.04, 0.36],
  },
};

export const cameraPreset: Instrument3DCameraPreset = {
  viewDirection: [1.82, 0.78, 3.05],
  fovDeg: 36,
  targetHeightFill: 0.66,
  usableHeightMarginFactor: 0.94,
  targetWidthFill: 0.85,
};

function createGasStatusTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 448;
  canvas.height = 176;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#071422';
    ctx.fillRect(0, 0, 448, 176);
    ctx.strokeStyle = '#06b6d4';
    ctx.lineWidth = 4;
    ctx.strokeRect(8, 8, 432, 160);

    const cols = [
      { label: 'H₂ PEM', val: '6.0', unit: 'bar', color: '#2dd4bf', x: 26 },
      { label: 'N₂ PSA', val: '8.0', unit: 'bar', color: '#38bdf8', x: 168 },
      { label: 'ZERO AIR', val: '5.5', unit: 'bar', color: '#fbbf24', x: 310 },
    ];
    cols.forEach((c) => {
      ctx.fillStyle = '#94a3b8';
      ctx.font = 'bold 16px ui-monospace, monospace';
      ctx.fillText(c.label, c.x, 46);
      ctx.fillStyle = c.color;
      ctx.font = 'bold 46px ui-monospace, monospace';
      ctx.fillText(c.val, c.x, 108);
      ctx.font = 'bold 18px ui-monospace, monospace';
      ctx.fillText(c.unit, c.x + 82, 106);
      ctx.fillStyle = '#10b981';
      ctx.font = 'bold 15px ui-monospace, monospace';
      ctx.fillText('● READY', c.x, 146);
    });
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  return tex;
}

export function build(): Instrument3DAssembly {
  const root = new THREE.Group();
  root.name = 'generic_gas_generator_procedural';
  const handles: Instrument3DPartHandle[] = [];

  const bodyWhite = new THREE.MeshStandardMaterial({ color: 0xeef3f8, roughness: 0.34, metalness: 0.14 });
  const navyMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.42, metalness: 0.32 });
  const slateMat = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.46, metalness: 0.38 });
  const steelMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.18, metalness: 0.88 });
  const tealMat = new THREE.MeshStandardMaterial({ color: 0x0d9488, roughness: 0.28, metalness: 0.24 });
  const blueMat = new THREE.MeshStandardMaterial({ color: 0x0284c7, roughness: 0.3, metalness: 0.24 });
  const amberMat = new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.32, metalness: 0.2 });
  const copperMat = new THREE.MeshStandardMaterial({ color: 0xd97706, roughness: 0.28, metalness: 0.8 });
  const rubberMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.9 });
  const tankGlass = new THREE.MeshStandardMaterial({
    color: 0xdbeafe,
    transparent: true,
    opacity: 0.46,
    roughness: 0.1,
    depthWrite: false,
  });
  const waterMat = new THREE.MeshStandardMaterial({
    color: 0x2dd4bf,
    transparent: true,
    opacity: 0.56,
    roughness: 0.12,
    depthWrite: false,
  });

  const footH = 0.036;
  const W = 0.96;
  const D = 0.74;

  // 1. STACK FRAME & COOLING/POWER BASE (FIXED)
  const baseGroup = new THREE.Group();
  [
    [-0.38, -0.28],
    [0.38, -0.28],
    [-0.38, 0.28],
    [0.38, 0.28],
  ].forEach(([fx, fz]) => {
    const f = new THREE.Mesh(new THREE.CylinderGeometry(0.048, 0.056, footH, 12), rubberMat);
    f.position.set(fx, footH / 2, fz);
    baseGroup.add(f);
  });

  const powerBase = new THREE.Mesh(new THREE.BoxGeometry(W, 0.28, D), navyMat);
  powerBase.position.set(0, footH + 0.14, 0);
  // Cooling louver bars on front
  for (let i = 0; i < 4; i++) {
    const slat = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.018, 0.025), slateMat);
    slat.position.set(-0.08, footH + 0.08 + i * 0.044, D / 2 + 0.008);
    baseGroup.add(slat);
  }
  const pwrBtn = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.024, 0.02, 12), tealMat);
  pwrBtn.rotation.x = Math.PI / 2;
  pwrBtn.position.set(0.32, footH + 0.15, D / 2 + 0.01);

  // Rear structural stack rails
  [-0.42, 0.42].forEach((rx) => {
    const rail = new THREE.Mesh(new THREE.BoxGeometry(0.045, 1.12, 0.055), slateMat);
    rail.position.set(rx, footH + 0.84, -D / 2 + 0.025);
    baseGroup.add(rail);
  });
  baseGroup.add(powerBase, pwrBtn);
  registerInstrumentPart(root, baseGroup, partsMeta.gg_stack_frame, handles);

  // 2. PEM HYDROGEN MODULE & DI WATER TANK (+Y) — Teal accent
  const h2Group = new THREE.Group();
  const h2Y = footH + 1.06 + 0.16;
  const h2Box = new THREE.Mesh(new THREE.BoxGeometry(W - 0.02, 0.30, D - 0.04), bodyWhite);
  h2Box.position.set(0, h2Y, -0.01);
  const h2Accent = new THREE.Mesh(new THREE.BoxGeometry(W, 0.045, D - 0.02), tealMat);
  h2Accent.position.set(0, h2Y + 0.14, -0.01);

  // Clear DI-water reservoir sight window on left front
  const diWindow = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.18, 0.055), tankGlass);
  diWindow.position.set(-0.26, h2Y - 0.02, D / 2 - 0.01);
  const diWater = new THREE.Mesh(new THREE.BoxGeometry(0.21, 0.12, 0.04), waterMat);
  diWater.position.set(-0.26, h2Y - 0.045, D / 2 - 0.01);
  const diCap = new THREE.Mesh(new THREE.CylinderGeometry(0.044, 0.044, 0.045, 14), tealMat);
  diCap.position.set(-0.26, h2Y + 0.18, 0.08);

  // Finned PEM cell stack block slightly visible on top
  const pemBlock = new THREE.Mesh(new THREE.BoxGeometry(0.30, 0.10, 0.24), slateMat);
  pemBlock.position.set(0.18, h2Y + 0.19, -0.04);

  h2Group.add(h2Box, h2Accent, diWindow, diWater, diCap, pemBlock);
  registerInstrumentPart(root, h2Group, partsMeta.gg_h2_pem_module, handles);

  // 3. PSA NITROGEN MODULE (+Z) — Navy/Blue accent + twin columns
  const n2Group = new THREE.Group();
  const n2Y = footH + 0.68 + 0.16;
  const n2Box = new THREE.Mesh(new THREE.BoxGeometry(W - 0.02, 0.30, D - 0.06), navyMat);
  n2Box.position.set(0, n2Y, -0.03);
  const n2Accent = new THREE.Mesh(new THREE.BoxGeometry(W, 0.04, D - 0.02), blueMat);
  n2Accent.position.set(0, n2Y + 0.14, -0.02);

  // Twin vertical PSA molecular-sieve columns visible inside front bay
  [-0.14, 0.14].forEach((cx) => {
    const col = new THREE.Mesh(new THREE.CylinderGeometry(0.068, 0.068, 0.22, 16), steelMat);
    col.position.set(cx, n2Y - 0.01, 0.25);
    const colCap = new THREE.Mesh(new THREE.CylinderGeometry(0.072, 0.072, 0.028, 16), blueMat);
    colCap.position.set(cx, n2Y + 0.10, 0.25);
    n2Group.add(col, colCap);
  });
  n2Group.add(n2Box, n2Accent);
  registerInstrumentPart(root, n2Group, partsMeta.gg_n2_psa_module, handles);

  // 4. CATALYTIC ZERO-AIR MODULE (-X, +Z) — Gray/Amber accent
  const airGroup = new THREE.Group();
  const airY = footH + 0.32 + 0.15;
  const airBox = new THREE.Mesh(new THREE.BoxGeometry(W - 0.02, 0.28, D - 0.06), slateMat);
  airBox.position.set(0, airY, -0.03);
  const airAccent = new THREE.Mesh(new THREE.BoxGeometry(W, 0.04, D - 0.02), amberMat);
  airAccent.position.set(0, airY + 0.13, -0.02);

  // Heated catalytic reactor tube + hydrocarbon scrubber
  const catTube = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.42, 16), copperMat);
  catTube.rotation.z = Math.PI / 2;
  catTube.position.set(-0.08, airY - 0.02, 0.24);
  const catScrub = new THREE.Mesh(new THREE.CylinderGeometry(0.042, 0.042, 0.20, 14), steelMat);
  catScrub.rotation.z = Math.PI / 2;
  catScrub.position.set(0.24, airY - 0.02, 0.24);

  airGroup.add(airBox, airAccent, catTube, catScrub);
  registerInstrumentPart(root, airGroup, partsMeta.gg_zero_air_module, handles);

  // 5. INTERNAL OIL-FREE COMPRESSOR & MEMBRANE DRYER (+X, +Y)
  const compGroup = new THREE.Group();
  const motor = new THREE.Mesh(new THREE.CylinderGeometry(0.095, 0.095, 0.22, 16), slateMat);
  motor.rotation.z = Math.PI / 2;
  motor.position.set(0.16, footH + 0.16, -0.08);
  [-0.08, 0.08].forEach((ox) => {
    const head = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.11, 0.10), steelMat);
    head.position.set(0.16 + ox, footH + 0.24, -0.08);
    compGroup.add(head);
  });
  const dryer = new THREE.Mesh(new THREE.CylinderGeometry(0.044, 0.044, 0.34, 14), blueMat);
  dryer.position.set(0.32, footH + 0.56, -0.14);
  compGroup.add(motor, dryer);
  registerInstrumentPart(root, compGroup, partsMeta.gg_compressor_dryer, handles);

  // 6. STATUS MONITOR & REGULATOR OUTLETS (+X, +Z)
  const uiGroup = new THREE.Group();
  const scrBox = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.18, 0.044), navyMat);
  scrBox.position.set(0.16, h2Y - 0.01, D / 2 + 0.012);
  const scrFace = new THREE.Mesh(
    new THREE.PlaneGeometry(0.42, 0.15),
    new THREE.MeshBasicMaterial({ map: createGasStatusTexture() })
  );
  scrFace.position.set(0.16, h2Y - 0.01, D / 2 + 0.036);

  // 3 color-coded side regulator outlet bulkhead ports
  [
    { y: h2Y, mat: tealMat },
    { y: n2Y, mat: blueMat },
    { y: airY, mat: amberMat },
  ].forEach((p) => {
    const port = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.036, 0.055, 12), p.mat);
    port.rotation.z = Math.PI / 2;
    port.position.set(W / 2 + 0.02, p.y, 0.12);
    uiGroup.add(port);
  });

  uiGroup.add(scrBox, scrFace);
  registerInstrumentPart(root, uiGroup, partsMeta.gg_status_outlets, handles);

  root.updateMatrixWorld(true);
  const boundingBox = new THREE.Box3().setFromObject(root);
  const triangleCount = countObjectTriangles(root);

  return { root, parts: handles, source: 'procedural', triangleCount, boundingBox };
}
