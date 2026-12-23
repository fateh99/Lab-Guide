import * as THREE from 'three';
import type {
  Instrument3DAssembly,
  Instrument3DCameraPreset,
  Instrument3DPartHandle,
  Instrument3DPartMetadata,
} from '../../types/instrument3DModel';
import { countObjectTriangles, registerInstrumentPart } from '../instrument3DGlbLoader';

export const partsMeta: Record<string, Instrument3DPartMetadata> = {
  toc_main_chassis: {
    id: 'toc_main_chassis',
    nameAr: 'الهيكل الرئيسي وشاشة التحكم (ppb TOC)',
    nameEn: 'Main Tower Chassis & Touchscreen',
    roleAr:
      'يحتضن إلكترونيات المعالجة والتحكم في تدفق العينة وشاشة اللمس التي تعرض قيم الكربون العضوي الكلي (TOC) والكربون غير العضوي (IC) بجزء من المليار.',
    roleEn:
      'Houses flow-control electronics and the color touchscreen displaying live ppb TOC, TC, and IC trending for pharmaceutical water systems.',
    specsAr: 'نطاق 0.5 ppb – 50 ppm • USP <643> / EP 2.2.44 • شاشة لمس',
    specsEn: '0.5 ppb – 50 ppm • USP <643> / EP 2.2.44 • Touchscreen UI',
    accentHex: '#0D9488',
    explodeOffset: [0, 0, 0],
  },
  toc_service_door: {
    id: 'toc_service_door',
    nameAr: 'باب الخدمة الأمامي الشفاف',
    nameEn: 'Front Transparent Service Door',
    roleAr:
      'يتيح الفحص البصري السريع لمفاعل الأكسدة بالأشعة فوق البنفسجية ومستويات التدفق والأنابيب مع حماية المستخدم من إشعاع المصباح.',
    roleEn:
      'Enables quick visual inspection of the UV reactor coil and fluidic tubing while shielding operators from UV emission and splashes.',
    specsAr: 'بولي كربونات مرشح للأشعة UV • مفصلات سريعة • قفل أمان',
    specsEn: 'UV-Filtering Polycarbonate • Magnetic Latch • Interlocked',
    accentHex: '#38BDF8',
    explodeOffset: [0, 0.06, 0.62],
  },
  toc_uv_reactor: {
    id: 'toc_uv_reactor',
    nameAr: 'ملف مفاعل الأكسدة ومصباح الأشعة فوق البنفسجية',
    nameEn: 'UV-Persulfate Oxidation Reactor & UV Lamp',
    roleAr:
      'يؤكسد المركبات العضوية داخل أنبوب كوارتز حلزوني حول مصباح UV عند 185/254 nm بمساعدة البرسلفات لتحويلها إلى غاز CO₂ قابل للقياس.',
    roleEn:
      'Photo-oxidizes dissolved organics inside a helical quartz coil wrapped around a 185/254 nm UV lamp with persulfate to form measurable CO₂.',
    specsAr: 'مصباح 185/254 nm • ملف كوارتز حلزوني • أكسدة باردة',
    specsEn: '185/254 nm UV Lamp • Helical Quartz Coil • Persulfate Aid',
    accentHex: '#8B5CF6',
    explodeOffset: [0.06, 0.44, 0.34],
  },
  toc_membrane_conductivity: {
    id: 'toc_membrane_conductivity',
    nameAr: 'وحدة فصل الغاز وكواشف الموصلية الغشائية',
    nameEn: 'Membrane Conductivity Sensor Block',
    roleAr:
      'يفصل غاز CO₂ الناتج عن الأكسدة عبر غشاء انتقائي نحو قناة ماء فائق النقاء ويقيس التغير في الموصلية بدقة مزدوجة.',
    roleEn:
      'Transfers generated CO₂ across a gas-permeable membrane into ultrapure water and quantifies carbon via dual differential conductivity cells.',
    specsAr: 'غشاء انتقائي لغاز CO₂ • خلايا موصلية مزدوجة • تعويض حراري',
    specsEn: 'CO₂ Gas-Permeable Membrane • Dual Conductivity Cells • ATC',
    accentHex: '#14B8A6',
    explodeOffset: [0.56, 0.38, 0.14],
  },
  toc_pump_reagents: {
    id: 'toc_pump_reagents',
    nameAr: 'المضخة التمعجية وزجاجات الكواشف',
    nameEn: 'Peristaltic Pump & Acid / Oxidizer Reagents',
    roleAr:
      'تضخ العينة وحمض الفوسفوريك لإزالة الكربون غير العضوي ومحلول البرسلفات المؤكسد بنسب تدفق دقيقة ومستمرة.',
    roleEn:
      'Meters sample, phosphoric acid (for IC removal), and persulfate oxidizer continuously through precision multi-channel peristaltic rollers.',
    specsAr: 'مضخة متعددة القنوات • حمض H₃PO₄ + برسلفات • أنابيب مقاومة',
    specsEn: 'Multi-Channel Pump • H₃PO₄ Acid + Oxidizer • Chemical Tubing',
    accentHex: '#F59E0B',
    explodeOffset: [-0.56, 0.08, 0.36],
  },
  toc_sipper_rack: {
    id: 'toc_sipper_rack',
    nameAr: 'وحدة سحب العينات وصينية القوارير',
    nameEn: 'Sipper Probe & Vial Rack',
    roleAr:
      'تسمح بسحب عينات المياه النقية والقياسية من قوارير زجاجية محكمة الغلق بحاجز PTFE لتنفيذ اختبارات الصلاحية USP <643>.',
    roleEn:
      'Draws water samples and system-suitability standards from septum-sealed glass vials with low-blank stainless sipper tubing.',
    specsAr: 'حامل 3 قوارير 40 mL • إبرة سحب فولاذية • غطاء PTFE/سيليكون',
    specsEn: '40 mL Vial Rack • Low-Blank Stainless Sipper • PTFE Septa',
    accentHex: '#0284C7',
    explodeOffset: [-0.54, 0.50, -0.02],
  },
};

export const cameraPreset: Instrument3DCameraPreset = {
  viewDirection: [2.05, 1.08, 2.85],
  fovDeg: 36,
  targetHeightFill: 0.66,
  usableHeightMarginFactor: 0.94,
  targetWidthFill: 0.86,
};

function createTocScreenTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#07131e';
    ctx.fillRect(0, 0, 512, 256);
    ctx.strokeStyle = '#14b8a6';
    ctx.lineWidth = 4;
    ctx.strokeRect(8, 8, 496, 240);

    ctx.fillStyle = '#14b8a6';
    ctx.fillRect(20, 22, 10, 212);

    ctx.fillStyle = '#94a3b8';
    ctx.font = 'bold 20px ui-monospace, monospace';
    ctx.fillText('TOC ANALYZER • USP <643>', 46, 48);

    ctx.fillStyle = '#f8fafc';
    ctx.font = 'bold 62px ui-monospace, monospace';
    ctx.fillText('4.2 ppb', 46, 122);

    ctx.fillStyle = '#2dd4bf';
    ctx.font = 'bold 24px ui-monospace, monospace';
    ctx.fillText('TOC', 360, 118);

    // Trend curve bar
    ctx.beginPath();
    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 4;
    ctx.moveTo(46, 198);
    ctx.lineTo(130, 186);
    ctx.lineTo(220, 190);
    ctx.lineTo(310, 174);
    ctx.lineTo(400, 178);
    ctx.lineTo(468, 170);
    ctx.stroke();

    ctx.fillStyle = '#cbd5e1';
    ctx.font = '600 19px ui-monospace, monospace';
    ctx.fillText('TC: 6.0 ppb   IC: 1.8 ppb   UV OK', 46, 232);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  return tex;
}

export function build(): Instrument3DAssembly {
  const root = new THREE.Group();
  root.name = 'generic_toc_analyzer_procedural';
  const handles: Instrument3DPartHandle[] = [];

  const bodyMat = new THREE.MeshStandardMaterial({ color: 0xeef2f6, roughness: 0.34, metalness: 0.14 });
  const navyMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.44, metalness: 0.28 });
  const slateMat = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.48, metalness: 0.36 });
  const steelMat = new THREE.MeshStandardMaterial({ color: 0xd4dde8, roughness: 0.18, metalness: 0.9 });
  const tealMat = new THREE.MeshStandardMaterial({ color: 0x0d9488, roughness: 0.3, metalness: 0.24 });
  const amberMat = new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.32, metalness: 0.25 });
  const rubberMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.9 });
  const glassMat = new THREE.MeshStandardMaterial({
    color: 0xdbeafe,
    transparent: true,
    opacity: 0.30,
    roughness: 0.08,
    depthWrite: false,
    side: THREE.DoubleSide,
  });

  // 1. MAIN TOWER CHASSIS & TOUCHSCREEN (FIXED)
  const chassis = new THREE.Group();
  const footH = 0.04;
  const footGeo = new THREE.CylinderGeometry(0.056, 0.064, footH, 12);
  [
    [-0.42, -0.34],
    [0.42, -0.34],
    [-0.42, 0.34],
    [0.42, 0.34],
  ].forEach(([fx, fz]) => {
    const f = new THREE.Mesh(footGeo, rubberMat);
    f.position.set(fx, footH / 2, fz);
    chassis.add(f);
  });

  // Rear core tower shell (leaves recessed bay on front lower half for UV reactor)
  const rearTower = new THREE.Mesh(new THREE.BoxGeometry(0.88, 1.38, 0.48), bodyMat);
  rearTower.position.set(0.08, footH + 0.69, -0.14);

  // Side navy framing pillar & top header overhang
  const leftPillar = new THREE.Mesh(new THREE.BoxGeometry(0.08, 1.38, 0.72), navyMat);
  leftPillar.position.set(-0.34, footH + 0.69, -0.02);
  const rightPillar = new THREE.Mesh(new THREE.BoxGeometry(0.08, 1.38, 0.72), navyMat);
  rightPillar.position.set(0.50, footH + 0.69, -0.02);
  const baseShelf = new THREE.Mesh(new THREE.BoxGeometry(0.92, 0.08, 0.76), navyMat);
  baseShelf.position.set(0.08, footH + 0.04, 0.0);

  // Upper touchscreen module tilted subtly forward
  const topHood = new THREE.Mesh(new THREE.BoxGeometry(0.92, 0.46, 0.32), navyMat);
  topHood.position.set(0.08, footH + 1.16, 0.22);
  const screen = new THREE.Mesh(
    new THREE.PlaneGeometry(0.74, 0.36),
    new THREE.MeshBasicMaterial({ map: createTocScreenTexture() })
  );
  screen.position.set(0.08, footH + 1.16, 0.383);

  // Top teal cap accent strip
  const topTrim = new THREE.Mesh(new THREE.BoxGeometry(0.94, 0.036, 0.78), tealMat);
  topTrim.position.set(0.08, footH + 1.40, -0.02);

  // Lower reagent/sipper side plinth on left side
  const sideDeck = new THREE.Mesh(new THREE.BoxGeometry(0.54, 0.08, 0.72), slateMat);
  sideDeck.position.set(-0.62, footH + 0.04, 0.02);

  chassis.add(rearTower, leftPillar, rightPillar, baseShelf, topHood, screen, topTrim, sideDeck);
  registerInstrumentPart(root, chassis, partsMeta.toc_main_chassis, handles);

  // 2. FRONT TRANSPARENT SERVICE DOOR (+Z)
  const doorGroup = new THREE.Group();
  const doorPane = new THREE.Mesh(
    new THREE.BoxGeometry(0.76, 0.80, 0.028),
    new THREE.MeshStandardMaterial({
      color: 0xbae6fd,
      transparent: true,
      opacity: 0.26,
      roughness: 0.08,
      depthWrite: false,
    })
  );
  doorPane.position.set(0.08, footH + 0.50, 0.34);
  const doorFrameTop = new THREE.Mesh(new THREE.BoxGeometry(0.78, 0.035, 0.036), tealMat);
  doorFrameTop.position.set(0.08, footH + 0.90, 0.34);
  const doorFrameBot = new THREE.Mesh(new THREE.BoxGeometry(0.78, 0.035, 0.036), tealMat);
  doorFrameBot.position.set(0.08, footH + 0.10, 0.34);
  const doorHandle = new THREE.Mesh(new THREE.BoxGeometry(0.032, 0.18, 0.045), steelMat);
  doorHandle.position.set(-0.24, footH + 0.52, 0.37);
  doorGroup.add(doorPane, doorFrameTop, doorFrameBot, doorHandle);
  registerInstrumentPart(root, doorGroup, partsMeta.toc_service_door, handles);

  // 3. UV-PERSULFATE OXIDATION REACTOR & UV LAMP (+Y, +Z)
  const uvGroup = new THREE.Group();
  const rx = -0.02;
  const ry = footH + 0.50;
  const rz = 0.18;

  // UV lamp tube with subtle violet-blue emissive glow (no Bloom)
  const uvLamp = new THREE.Mesh(
    new THREE.CylinderGeometry(0.055, 0.055, 0.54, 16),
    new THREE.MeshStandardMaterial({
      color: 0xc4b5fd,
      emissive: 0x7c3aed,
      emissiveIntensity: 0.55,
      roughness: 0.18,
    })
  );
  uvLamp.position.set(rx, ry, rz);

  // Helical quartz oxidation coil wrapped around UV lamp
  const coilPts: THREE.Vector3[] = [];
  for (let i = 0; i <= 48; i++) {
    const t = i / 48;
    const angle = t * Math.PI * 10;
    coilPts.push(new THREE.Vector3(rx + Math.cos(angle) * 0.105, ry - 0.22 + t * 0.44, rz + Math.sin(angle) * 0.105));
  }
  const coilTube = new THREE.Mesh(
    new THREE.TubeGeometry(new THREE.CatmullRomCurve3(coilPts), 64, 0.015, 8, false),
    new THREE.MeshStandardMaterial({
      color: 0xa78bfa,
      emissive: 0x3b82f6,
      emissiveIntensity: 0.22,
      transparent: true,
      opacity: 0.72,
      roughness: 0.1,
    })
  );

  // End caps of UV reactor
  const capTop = new THREE.Mesh(new THREE.CylinderGeometry(0.135, 0.135, 0.05, 18), steelMat);
  capTop.position.set(rx, ry + 0.28, rz);
  const capBot = new THREE.Mesh(new THREE.CylinderGeometry(0.135, 0.135, 0.05, 18), steelMat);
  capBot.position.set(rx, ry - 0.28, rz);
  uvGroup.add(uvLamp, coilTube, capTop, capBot);
  registerInstrumentPart(root, uvGroup, partsMeta.toc_uv_reactor, handles);

  // 4. MEMBRANE CONDUCTIVITY SENSOR BLOCK (+X, +Y)
  const condGroup = new THREE.Group();
  const blockMain = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.42, 0.22), slateMat);
  blockMain.position.set(0.32, footH + 0.50, 0.18);
  const membranePlate = new THREE.Mesh(new THREE.BoxGeometry(0.255, 0.06, 0.235), tealMat);
  membranePlate.position.set(0.32, footH + 0.50, 0.18);
  // Dual conductivity sensor cylinders on top of block
  [-0.055, 0.055].forEach((ox) => {
    const cell = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.036, 0.16, 14), steelMat);
    cell.position.set(0.32 + ox, footH + 0.76, 0.18);
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.038, 0.008, 6, 16), amberMat);
    ring.rotation.x = Math.PI / 2;
    ring.position.set(0.32 + ox, footH + 0.82, 0.18);
    condGroup.add(cell, ring);
  });
  condGroup.add(blockMain, membranePlate);
  registerInstrumentPart(root, condGroup, partsMeta.toc_membrane_conductivity, handles);

  // 5. PERISTALTIC PUMP & ACID/OXIDIZER REAGENTS (-X, +Z)
  const pumpGroup = new THREE.Group();
  const pumpHead = new THREE.Mesh(new THREE.CylinderGeometry(0.105, 0.105, 0.09, 20), navyMat);
  pumpHead.rotation.x = Math.PI / 2;
  pumpHead.position.set(-0.56, footH + 0.62, 0.12);
  // 3 stainless rollers inside pump ring
  for (let i = 0; i < 3; i++) {
    const a = (i * Math.PI * 2) / 3;
    const roller = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.095, 10), steelMat);
    roller.rotation.x = Math.PI / 2;
    roller.position.set(-0.56 + Math.cos(a) * 0.058, footH + 0.62 + Math.sin(a) * 0.058, 0.13);
    pumpGroup.add(roller);
  }
  const pumpPlate = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.30, 0.16), slateMat);
  pumpPlate.position.set(-0.54, footH + 0.62, -0.02);

  // Acid bottle (amber) & Oxidizer bottle (blue-tinted translucent)
  const acidBottle = new THREE.Mesh(
    new THREE.CylinderGeometry(0.088, 0.088, 0.28, 16),
    new THREE.MeshStandardMaterial({ color: 0xb45309, transparent: true, opacity: 0.78, roughness: 0.18 })
  );
  acidBottle.position.set(-0.72, footH + 0.22, -0.14);
  const acidCap = new THREE.Mesh(new THREE.CylinderGeometry(0.044, 0.044, 0.048, 12), amberMat);
  acidCap.position.set(-0.72, footH + 0.38, -0.14);

  const oxBottle = new THREE.Mesh(
    new THREE.CylinderGeometry(0.088, 0.088, 0.28, 16),
    new THREE.MeshStandardMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.56, roughness: 0.16 })
  );
  oxBottle.position.set(-0.50, footH + 0.22, -0.14);
  const oxCap = new THREE.Mesh(new THREE.CylinderGeometry(0.044, 0.044, 0.048, 12), tealMat);
  oxCap.position.set(-0.50, footH + 0.38, -0.14);

  pumpGroup.add(pumpHead, pumpPlate, acidBottle, acidCap, oxBottle, oxCap);
  registerInstrumentPart(root, pumpGroup, partsMeta.toc_pump_reagents, handles);

  // 6. SIPPER PROBE & VIAL RACK (-X, +Y)
  const rackGroup = new THREE.Group();
  const rackBase = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.04, 0.20), navyMat);
  rackBase.position.set(-0.62, footH + 0.10, 0.22);
  [-0.13, 0, 0.13].forEach((ox) => {
    const vial = new THREE.Mesh(new THREE.CylinderGeometry(0.044, 0.044, 0.20, 14), glassMat);
    vial.position.set(-0.62 + ox, footH + 0.22, 0.22);
    const vCap = new THREE.Mesh(new THREE.CylinderGeometry(0.046, 0.046, 0.036, 14), rubberMat);
    vCap.position.set(-0.62 + ox, footH + 0.335, 0.22);
    const septum = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.01, 12), amberMat);
    septum.position.set(-0.62 + ox, footH + 0.355, 0.22);
    rackGroup.add(vial, vCap, septum);
  });
  // Stainless steel sipper probe entering center vial
  const sipperRod = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, 0.34, 8), steelMat);
  sipperRod.position.set(-0.62, footH + 0.42, 0.22);
  const sipperArc = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-0.62, footH + 0.59, 0.22),
    new THREE.Vector3(-0.58, footH + 0.66, 0.20),
    new THREE.Vector3(-0.56, footH + 0.62, 0.12),
  ]);
  const sipperLine = new THREE.Mesh(new THREE.TubeGeometry(sipperArc, 10, 0.008, 8, false), tealMat);
  rackGroup.add(rackBase, sipperRod, sipperLine);
  registerInstrumentPart(root, rackGroup, partsMeta.toc_sipper_rack, handles);

  root.updateMatrixWorld(true);
  const boundingBox = new THREE.Box3().setFromObject(root);
  const triangleCount = countObjectTriangles(root);

  return { root, parts: handles, source: 'procedural', triangleCount, boundingBox };
}
