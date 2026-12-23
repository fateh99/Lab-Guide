import * as THREE from 'three';
import type {
  Instrument3DAssembly,
  Instrument3DCameraPreset,
  Instrument3DPartHandle,
  Instrument3DPartMetadata,
} from '../../types/instrument3DModel';
import { countObjectTriangles, registerInstrumentPart } from '../instrument3DGlbLoader';
import {
  addLevelingFeet,
  addSpiritBubbleLevel,
  createBalanceMaterials,
  createWeighCellGroup,
} from './BalanceBaseHelper';

export const partsMeta: Record<string, Instrument3DPartMetadata> = {
  wv_balance_base: {
    id: 'wv_balance_base',
    nameAr: 'قاعدة الميزان وخلية الوزن الكهرومغناطيسية',
    nameEn: 'Balance Base & EMFR Load Cell',
    roleAr:
      'هيكل معدني مصبوب ثقيل يستند إلى أرجل تسوية دقيقة وفقاعة أفقية، ويحتضن خلية استعادة القوة الكهرومغناطيسية (EMFR) لضمان ثبات الوزن المرحلي.',
    roleEn:
      'Heavy cast balance chassis leveled with adjustable feet and a spirit bubble, enclosing the precision EMFR electromagnetic load cell.',
    specsAr: 'خلية EMFR • ميزان تسوية مدمج • USP <905>',
    specsEn: 'EMFR Weigh Cell • Spirit Level • USP <905>',
    accentHex: '#1E293B',
    explodeOffset: [0, 0, 0],
  },
  wv_draft_shield: {
    id: 'wv_draft_shield',
    nameAr: 'درع الهواء الزجاجي الواقي (Low-Profile)',
    nameEn: 'Low-Profile Glass Draft Shield',
    roleAr:
      'درع هواء زجاجي شفاف قصير الارتفاع يسهّل وضع الأقراص والكبسولات بسرعة أثناء الفحص المرحلي (IPC) مع حجب التيارات الهوائية الجانبية.',
    roleEn:
      'Low-profile glass draft ring protecting the weighing pan from room air currents while allowing rapid manual or robotic tablet placement.',
    specsAr: 'درع هواء قصير • فتح سريع • رؤية محيطية كاملة',
    specsEn: 'Low-Profile Glass • Fast Access • Draft Isolation',
    accentHex: '#38BDF8',
    explodeOffset: [0, 0.40, 0.16],
  },
  wv_tablet_pan: {
    id: 'wv_tablet_pan',
    nameAr: 'كفة وزن الأقراص الخاصة ومجرفة التفريغ',
    nameEn: 'Tablet Weighing Pan & Catch Chute',
    roleAr:
      'كفة مصغّرة مخصّصة لاستقبال الأقراص المفردة والكبسولات وتوجيهها نحو مجرفة تفريغ مائلة بعد تسجيل الوزن الفردي.',
    roleEn:
      'Specialized micro-grooved stainless pan cradling individual tablets and capsules with a side chute guiding weighed units off the deck.',
    specsAr: 'فولاذ 316 مضاد للكهرباء الساكنة • مجرفة تفريغ مائلة',
    specsEn: 'Anti-Static 316 Pan • Tablet Discharge Chute',
    accentHex: '#0D9488',
    explodeOffset: [0, 0.34, 0],
  },
  wv_sample_tray: {
    id: 'wv_sample_tray',
    nameAr: 'صينية/رف تلقيم عينات الأقراص والكبسولات',
    nameEn: 'IPC Tablet/Capsule Sample Tray',
    roleAr:
      'صينية جانبية مرتبة تحفظ دفعة الأقراص أو الكبسولات (10 / 20 وحدة) قبل وزن كل وحدة تباعاً لحساب تجانس الكتلة والانحراف.',
    roleEn:
      'Indexed side staging tray holding batch tablets and two-piece capsules for sequential USP <905> uniformity-of-dosage-units weighing.',
    specsAr: '10 مواضع مرقّمة • أقراص وكبسولات • فحص IPC سريع',
    specsEn: 'Indexed IPC Tray • Tablets & Capsules • Fast Feed',
    accentHex: '#06B6D4',
    explodeOffset: [-0.36, 0.06, 0.32],
  },
  wv_ipc_terminal: {
    id: 'wv_ipc_terminal',
    nameAr: 'وحدة الشاشة والتقرير الإحصائي (AVG / %RSD / Pass)',
    nameEn: 'Control Terminal — AVG / %RSD / Pass',
    roleAr:
      'شاشة رقمية أمامية تعرض المتوسط الحسابي (AVG)، والانحراف المعياري النسبي (%RSD)، وأشرطة القبول/الرفض الخضراء طبقاً لـ USP <905>.',
    roleEn:
      'Sloped IPC terminal plotting live unit weight, running AVG, %RSD, and green USP <905> Pass/Fail limit tolerance bars.',
    specsAr: 'AVG: 500.2 mg • %RSD: 0.42% • PASS أخضر',
    specsEn: 'AVG / %RSD / Pass Bars • USP <905> Report',
    accentHex: '#10B981',
    explodeOffset: [0.32, 0.06, 0.36],
  },
};

export const cameraPreset: Instrument3DCameraPreset = {
  viewDirection: [1.80, 1.12, 2.9],
  fovDeg: 36,
  targetHeightFill: 0.65,
  usableHeightMarginFactor: 0.94,
  targetWidthFill: 0.86,
};

function createIpcBalanceScreenTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 176;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#07131e';
    ctx.fillRect(0, 0, 512, 176);
    ctx.strokeStyle = '#10b981';
    ctx.lineWidth = 4;
    ctx.strokeRect(8, 8, 496, 160);
    ctx.fillStyle = '#10b981';
    ctx.fillRect(18, 18, 10, 140);

    ctx.fillStyle = '#94a3b8';
    ctx.font = 'bold 17px ui-monospace, monospace';
    ctx.fillText('IPC WEIGHT VARIATION  •  USP <905>', 42, 40);

    ctx.fillStyle = '#f8fafc';
    ctx.font = 'bold 46px ui-monospace, monospace';
    ctx.fillText('500.2', 42, 98);
    ctx.font = 'bold 20px ui-monospace, monospace';
    ctx.fillStyle = '#2dd4bf';
    ctx.fillText('mg', 194, 96);

    ctx.fillStyle = '#10b981';
    ctx.fillRect(298, 56, 182, 34);
    ctx.fillStyle = '#022c22';
    ctx.font = 'bold 20px ui-monospace, monospace';
    ctx.fillText('✓ PASS  (n=20)', 312, 80);

    // Green tolerance acceptance bar graphic
    ctx.fillStyle = '#1e293b';
    ctx.fillRect(42, 118, 438, 16);
    ctx.fillStyle = '#10b981';
    ctx.fillRect(130, 118, 260, 16);
    ctx.fillStyle = '#f8fafc';
    ctx.fillRect(256, 114, 6, 24);

    ctx.fillStyle = '#cbd5e1';
    ctx.font = 'bold 16px ui-monospace, monospace';
    ctx.fillText('AVG: 500.2 mg     •     %RSD: 0.42%', 42, 154);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  return tex;
}

export function build(): Instrument3DAssembly {
  const root = new THREE.Group();
  root.name = 'generic_weight_variation_balance_procedural';
  const handles: Instrument3DPartHandle[] = [];

  const mats = createBalanceMaterials();
  const tabletMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.44, metalness: 0.02 });
  const capTeal = new THREE.MeshStandardMaterial({ color: 0x0d9488, roughness: 0.28, metalness: 0.08 });
  const capAmber = new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.3, metalness: 0.08 });
  const footH = 0.04;

  // 1. BALANCE BASE & EMFR LOAD CELL (FIXED) — reused from BalanceBaseHelper
  const baseGroup = new THREE.Group();
  addLevelingFeet(
    baseGroup,
    [
      [-0.36, -0.32],
      [0.36, -0.32],
      [-0.36, 0.32],
      [0.36, 0.32],
    ],
    footH,
    0.048,
    mats.rubber,
    mats.steel
  );

  const lowerSkirt = new THREE.Mesh(new THREE.BoxGeometry(0.88, 0.09, 0.82), mats.navy);
  lowerSkirt.position.set(0.06, footH + 0.045, 0);
  const deckBody = new THREE.Mesh(new THREE.BoxGeometry(0.86, 0.14, 0.80), mats.body);
  deckBody.position.set(0.06, footH + 0.16, 0);
  const rearTower = new THREE.Mesh(new THREE.BoxGeometry(0.84, 0.30, 0.22), mats.body);
  rearTower.position.set(0.06, footH + 0.36, -0.28);
  const tealStrip = new THREE.Mesh(new THREE.BoxGeometry(0.88, 0.022, 0.82), mats.teal);
  tealStrip.position.set(0.06, footH + 0.225, 0);

  const weighCell = createWeighCellGroup(mats, 0.82, true);
  weighCell.position.set(0.06, footH + 0.12, -0.02);

  addSpiritBubbleLevel(baseGroup, -0.28, footH + 0.236, 0.28, mats.navy);

  baseGroup.add(lowerSkirt, deckBody, rearTower, tealStrip, weighCell);
  registerInstrumentPart(root, baseGroup, partsMeta.wv_balance_base, handles);

  // 2. LOW-PROFILE GLASS DRAFT SHIELD (+Y, +Z)
  const shieldGroup = new THREE.Group();
  const sY = footH + 0.24;
  const sX = 0.06;
  const sZ = 0.02;
  const sW = 0.56;
  const sD = 0.44;
  const sH = 0.26;

  const frontP = new THREE.Mesh(new THREE.BoxGeometry(sW, sH, 0.016), mats.glass);
  frontP.position.set(sX, sY + sH / 2, sZ + sD / 2);
  const leftP = new THREE.Mesh(new THREE.BoxGeometry(0.016, sH, sD), mats.glass);
  leftP.position.set(sX - sW / 2, sY + sH / 2, sZ);
  const rightP = leftP.clone();
  rightP.position.x = sX + sW / 2;
  const topRim = new THREE.Mesh(new THREE.TorusGeometry(0.24, 0.012, 6, 24), mats.navy);
  topRim.rotation.x = Math.PI / 2;
  topRim.position.set(sX, sY + sH, sZ);
  const topRing = new THREE.Mesh(new THREE.BoxGeometry(sW + 0.02, 0.018, 0.024), mats.teal);
  topRing.position.set(sX, sY + sH, sZ + sD / 2);

  shieldGroup.add(frontP, leftP, rightP, topRim, topRing);
  registerInstrumentPart(root, shieldGroup, partsMeta.wv_draft_shield, handles);

  // 3. TABLET WEIGHING PAN & CATCH CHUTE (+Y)
  const panGroup = new THREE.Group();
  const panY = footH + 0.27;
  const panBase = new THREE.Mesh(new THREE.CylinderGeometry(0.145, 0.125, 0.028, 22), mats.steel);
  panBase.position.set(sX, panY, sZ);
  const panRim = new THREE.Mesh(new THREE.TorusGeometry(0.145, 0.009, 6, 22), mats.teal);
  panRim.rotation.x = Math.PI / 2;
  panRim.position.set(sX, panY + 0.015, sZ);

  // White tablet seated dead-center on weighing pan
  const activeTab = new THREE.Mesh(new THREE.CylinderGeometry(0.044, 0.044, 0.024, 16), tabletMat);
  activeTab.position.set(sX, panY + 0.026, sZ);

  // Angled side discharge catch chute
  const chute = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.016, 0.10), mats.steel);
  chute.position.set(sX + 0.19, panY - 0.01, sZ + 0.02);
  chute.rotation.z = -0.32;

  panGroup.add(panBase, panRim, activeTab, chute);
  registerInstrumentPart(root, panGroup, partsMeta.wv_tablet_pan, handles);

  // 4. IPC TABLET / CAPSULE SAMPLE TRAY (-X, +Z)
  const trayGroup = new THREE.Group();
  const tX = -0.60;
  const tBase = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.036, 0.56), mats.navy);
  tBase.position.set(tX, footH + 0.018, 0.04);
  const tFoot = new THREE.Mesh(new THREE.BoxGeometry(0.36, footH, 0.54), mats.rubber);
  tFoot.position.set(tX, footH / 2, 0.04);
  const tTop = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.018, 0.52), mats.steel);
  tTop.position.set(tX, footH + 0.042, 0.04);
  trayGroup.add(tFoot, tBase, tTop);

  // Neat rows of white tablets and two-tone capsules
  for (let row = 0; row < 4; row++) {
    const rz = -0.14 + row * 0.11;
    const tab = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.032, 0.02, 12), tabletMat);
    tab.position.set(tX - 0.08, footH + 0.06, rz);
    const cap = new THREE.Mesh(
      new THREE.CapsuleGeometry(0.018, 0.04, 6, 10),
      row % 2 === 0 ? capTeal : capAmber
    );
    cap.rotation.z = Math.PI / 2;
    cap.position.set(tX + 0.08, footH + 0.066, rz);
    trayGroup.add(tab, cap);
  }
  registerInstrumentPart(root, trayGroup, partsMeta.wv_sample_tray, handles);

  // 5. CONTROL TERMINAL — AVG / %RSD / PASS (+X, +Z)
  const termGroup = new THREE.Group();
  const scrPivot = new THREE.Group();
  scrPivot.position.set(0.06, footH + 0.135, 0.44);
  scrPivot.rotation.x = -0.34;
  const bezel = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.21, 0.044), mats.navy);
  const lcd = new THREE.Mesh(
    new THREE.PlaneGeometry(0.68, 0.175),
    new THREE.MeshBasicMaterial({ map: createIpcBalanceScreenTexture() })
  );
  lcd.position.set(0, 0, 0.024);
  scrPivot.add(bezel, lcd);
  termGroup.add(scrPivot);
  registerInstrumentPart(root, termGroup, partsMeta.wv_ipc_terminal, handles);

  root.updateMatrixWorld(true);
  const boundingBox = new THREE.Box3().setFromObject(root);
  const triangleCount = countObjectTriangles(root);

  return { root, parts: handles, source: 'procedural', triangleCount, boundingBox };
}
