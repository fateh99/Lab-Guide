import * as THREE from 'three';
import type {
  Instrument3DAssembly,
  Instrument3DCameraPreset,
  Instrument3DPartHandle,
  Instrument3DPartMetadata,
} from '../../types/instrument3DModel';
import { countObjectTriangles, registerInstrumentPart } from '../instrument3DGlbLoader';

export const partsMeta: Record<string, Instrument3DPartMetadata> = {
  spe_glass_chamber: {
    id: 'spe_glass_chamber',
    nameAr: 'الحوض الزجاجي المستطيل والقاعدة',
    nameEn: 'Transparent Glass Vacuum Chamber',
    roleAr:
      'يوفر حجرة تفريغ من زجاج البوروسيليكات السميك الشفاف تتيح مراقبة تدفق القطرات داخل جميع أنابيب الاستقبال دون فتح النظام.',
    roleEn:
      'Thick-wall rectangular borosilicate vacuum tank enabling clear 360° monitoring of elution drips across all 12 ports.',
    specsAr: 'زجاج بوروسيليكات سميك • سعة 12 منفذاً • مقاومة مذيبات',
    specsEn: 'Borosilicate Tank • 12-Port Format • Solvent Resistant',
    accentHex: '#38BDF8',
    explodeOffset: [0, 0, 0],
  },
  spe_collection_rack: {
    id: 'spe_collection_rack',
    nameAr: 'رف التجميع الداخلي و12 أنبوب اختبار زجاجي',
    nameEn: 'Collection Rack & 12 Glass Test Tubes',
    roleAr:
      'يحافظ على محاذاة أنابيب الاستقبال الزجاجية الاثني عشر أسفل فوهات التسليم مباشرة لمنع التلوث المتبادل أو فقدان المستخلصات.',
    roleEn:
      'Removable multi-tier rack precisely aligns twelve borosilicate receiving tubes directly under each delivery needle.',
    specsAr: 'رف قابل للتبديل • 12 أنبوب 10–15 mL • محاذاة دقيقة',
    specsEn: 'Adjustable Rack • 12 × 10–15 mL Tubes • Zero Cross-Talk',
    accentHex: '#64748B',
    explodeOffset: [0, 0.04, 0.56],
  },
  spe_manifold_cover: {
    id: 'spe_manifold_cover',
    nameAr: 'غطاء الصمامات وحلقة الإحكام المطاطية',
    nameEn: 'Vacuum Manifold Cover & Gasket',
    roleAr:
      'غطاء Delrin/PTFE خامل كيميائياً يرتكز على حشية إحكام مطاطية لإغلاق الحوض بإحكام وضمان استقرار الضغط السلبي داخله.',
    roleEn:
      'Chemically inert anodized/Delrin lid seating firmly on a solvent-resistant gasket to hold stable negative pressure.',
    specsAr: 'غطاء Delrin/PTFE • حلقة إحكام Viton • خامل كيميائياً',
    specsEn: 'Delrin/PTFE Lid • Elastomer Gasket • Leak-Tight Seal',
    accentHex: '#1E293B',
    explodeOffset: [0, 0.30, 0.0],
  },
  spe_stopcock_valves: {
    id: 'spe_stopcock_valves',
    nameAr: 'صمامات التحكم بالإبرة (12) وموزعات التسليم',
    nameEn: '12 Individual Stopcock Valves & Delivery Tips',
    roleAr:
      'تسمح بضبط سرعة التدفق أو إيقاف كل خرطوشة بشكل مستقل تماماً باستخدام صمامات إبرة وموصلات Luer تمنع التلوث المتقاطع.',
    roleEn:
      'Twelve independent PTFE stopcocks throttle or isolate individual ports while disposable delivery tips eliminate carryover.',
    specsAr: '12 صمام Luer مستقل • فوهات فولاذ/PTFE • تحكم فردي',
    specsEn: '12 Luer Stopcocks • Steel/PTFE Tips • Flow Control',
    accentHex: '#0D9488',
    explodeOffset: [0, 0.34, 0.28],
  },
  spe_cartridges: {
    id: 'spe_cartridges',
    nameAr: 'خراطيش الطور الصلب SPE المعبأة (12 خرطوشة)',
    nameEn: '12 SPE Extraction Cartridges with Sorbent Bed',
    roleAr:
      'تحوي طبقة ماصة انتقائية (مثل C18 أو Silica) لاحتجاز المادة الفعالة وتنقيتها من الشوائب عبر مراحل الترطيب والتحميل والغسيل والاستخلاص.',
    roleEn:
      'Packed with selective sorbent beds (e.g., C18, Silica, HLB) to isolate and concentrate target analytes prior to HPLC/GC injection.',
    specsAr: '12 خرطوشة 3–6 mL • طور ماص C18/HLB • تنقية وتركيز',
    specsEn: '12 × 3–6 mL Barrels • C18 / HLB Sorbent • High Recovery',
    accentHex: '#F59E0B',
    explodeOffset: [0, 0.62, 0.0],
  },
  spe_vacuum_gauge: {
    id: 'spe_vacuum_gauge',
    nameAr: 'مقياس التفريغ الدائري وصمام التحكم بالضغط',
    nameEn: 'Vacuum Gauge & Bleed Valve',
    roleAr:
      'يراقب المقياس الدائري مستوى الضغط السلبي (inHg / mbar) بينما يسمح صمام التنفيس بضبط سرعة السحب أو تحرير التفريغ بلطف.',
    roleEn:
      'Analog dial gauge displays chamber negative pressure (mbar / inHg) paired with a fine needle bleed valve for gentle drop control.',
    specsAr: 'نطاق 0 إلى -1000 mbar • صمام تنفيس نحاسي دقيق',
    specsEn: '0 to -1000 mbar Gauge • Fine Bleed Needle Valve',
    accentHex: '#D97706',
    explodeOffset: [0.44, 0.30, 0.10],
  },
};

export const cameraPreset: Instrument3DCameraPreset = {
  viewDirection: [1.85, 1.18, 2.95],
  fovDeg: 36,
  targetHeightFill: 0.66,
  usableHeightMarginFactor: 0.94,
  targetWidthFill: 0.86,
};

function createGaugeTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 128;
  canvas.height = 128;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#f8fafc';
    ctx.beginPath();
    ctx.arc(64, 64, 62, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#0f172a';
    ctx.lineWidth = 6;
    ctx.stroke();
    // Tick arc
    ctx.strokeStyle = '#0d9488';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.arc(64, 64, 42, Math.PI * 0.75, Math.PI * 2.25);
    ctx.stroke();
    // Needle
    ctx.strokeStyle = '#ef4444';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(64, 64);
    ctx.lineTo(36, 40);
    ctx.stroke();
    ctx.fillStyle = '#0f172a';
    ctx.font = 'bold 14px ui-monospace, monospace';
    ctx.fillText('mbar', 45, 96);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

export function build(): Instrument3DAssembly {
  const root = new THREE.Group();
  root.name = 'generic_spe_manifold_procedural';
  const handles: Instrument3DPartHandle[] = [];

  const navyMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.44, metalness: 0.3 });
  const slateMat = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.46, metalness: 0.38 });
  const steelMat = new THREE.MeshStandardMaterial({ color: 0xd4dde8, roughness: 0.18, metalness: 0.9 });
  const tealMat = new THREE.MeshStandardMaterial({ color: 0x0d9488, roughness: 0.3, metalness: 0.24 });
  const brassMat = new THREE.MeshStandardMaterial({ color: 0xd97706, roughness: 0.26, metalness: 0.76 });
  const whiteMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.36, metalness: 0.06 });
  const sorbentMat = new THREE.MeshStandardMaterial({ color: 0xfde68a, roughness: 0.74, metalness: 0.02 });
  const rubberMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.92 });
  const glassMat = new THREE.MeshStandardMaterial({
    color: 0xdbeafe,
    transparent: true,
    opacity: 0.30,
    roughness: 0.08,
    depthWrite: false,
    side: THREE.DoubleSide,
  });

  const colXs = [-0.45, -0.27, -0.09, 0.09, 0.27, 0.45];
  const rowZs = [-0.14, 0.14];
  const footH = 0.04;

  // 1. TRANSPARENT GLASS VACUUM CHAMBER & BASE (FIXED)
  const chamber = new THREE.Group();
  [
    [-0.56, -0.26],
    [0.56, -0.26],
    [-0.56, 0.26],
    [0.56, 0.26],
  ].forEach(([fx, fz]) => {
    const f = new THREE.Mesh(new THREE.CylinderGeometry(0.048, 0.056, footH, 12), rubberMat);
    f.position.set(fx, footH / 2, fz);
    chamber.add(f);
  });

  const basePad = new THREE.Mesh(new THREE.BoxGeometry(1.26, 0.07, 0.66), navyMat);
  basePad.position.set(-0.04, footH + 0.035, 0);
  // Thick rectangular transparent glass tank walls
  const tank = new THREE.Mesh(new THREE.BoxGeometry(1.22, 0.48, 0.62), glassMat);
  tank.position.set(-0.04, footH + 0.31, 0);
  chamber.add(basePad, tank);
  registerInstrumentPart(root, chamber, partsMeta.spe_glass_chamber, handles);

  // 2. INTERNAL COLLECTION RACK & 12 GLASS TEST TUBES (+Z)
  const rackGroup = new THREE.Group();
  const rackBase = new THREE.Mesh(new THREE.BoxGeometry(1.12, 0.03, 0.50), whiteMat);
  rackBase.position.set(-0.04, footH + 0.10, 0);
  const rackMid = new THREE.Mesh(new THREE.BoxGeometry(1.12, 0.025, 0.50), whiteMat);
  rackMid.position.set(-0.04, footH + 0.30, 0);
  const tubeGeo = new THREE.CylinderGeometry(0.036, 0.036, 0.32, 12);
  colXs.forEach((cx) => {
    rowZs.forEach((cz) => {
      const t = new THREE.Mesh(tubeGeo, glassMat);
      t.position.set(cx - 0.04, footH + 0.27, cz);
      rackGroup.add(t);
    });
  });
  rackGroup.add(rackBase, rackMid);
  registerInstrumentPart(root, rackGroup, partsMeta.spe_collection_rack, handles);

  // 3. MANIFOLD COVER & ELASTOMER GASKET (+Y)
  const coverGroup = new THREE.Group();
  const gasket = new THREE.Mesh(new THREE.BoxGeometry(1.25, 0.026, 0.65), rubberMat);
  gasket.position.set(-0.04, footH + 0.56, 0);
  const lid = new THREE.Mesh(new THREE.BoxGeometry(1.28, 0.075, 0.68), navyMat);
  lid.position.set(-0.04, footH + 0.61, 0);
  const lidTrim = new THREE.Mesh(new THREE.BoxGeometry(1.30, 0.022, 0.70), tealMat);
  lidTrim.position.set(-0.04, footH + 0.648, 0);
  coverGroup.add(gasket, lid, lidTrim);
  registerInstrumentPart(root, coverGroup, partsMeta.spe_manifold_cover, handles);

  // 4. 12 INDIVIDUAL STOPCOCK VALVES & DELIVERY TIPS (+Y, +Z)
  const valvesGroup = new THREE.Group();
  const bodyGeo = new THREE.CylinderGeometry(0.026, 0.022, 0.09, 10);
  const handleGeo = new THREE.BoxGeometry(0.056, 0.02, 0.018);
  const tipGeo = new THREE.CylinderGeometry(0.008, 0.005, 0.14, 8);
  colXs.forEach((cx) => {
    rowZs.forEach((cz) => {
      const x = cx - 0.04;
      const body = new THREE.Mesh(bodyGeo, slateMat);
      body.position.set(x, footH + 0.69, cz);
      const knob = new THREE.Mesh(handleGeo, tealMat);
      knob.position.set(x + 0.02, footH + 0.69, cz + 0.02);
      const tip = new THREE.Mesh(tipGeo, steelMat);
      tip.position.set(x, footH + 0.51, cz);
      valvesGroup.add(body, knob, tip);
    });
  });
  registerInstrumentPart(root, valvesGroup, partsMeta.spe_stopcock_valves, handles);

  // 5. 12 PACKED SPE EXTRACTION CARTRIDGES (+Y high crown)
  const cartGroup = new THREE.Group();
  const barrelGeo = new THREE.CylinderGeometry(0.036, 0.032, 0.24, 12);
  const bedGeo = new THREE.CylinderGeometry(0.032, 0.032, 0.075, 12);
  const flangeGeo = new THREE.CylinderGeometry(0.046, 0.046, 0.02, 12);
  colXs.forEach((cx) => {
    rowZs.forEach((cz) => {
      const x = cx - 0.04;
      const barrel = new THREE.Mesh(barrelGeo, whiteMat);
      barrel.position.set(x, footH + 0.85, cz);
      const bed = new THREE.Mesh(bedGeo, sorbentMat);
      bed.position.set(x, footH + 0.78, cz);
      const flange = new THREE.Mesh(flangeGeo, whiteMat);
      flange.position.set(x, footH + 0.97, cz);
      cartGroup.add(barrel, bed, flange);
    });
  });
  registerInstrumentPart(root, cartGroup, partsMeta.spe_cartridges, handles);

  // 6. ANALOG VACUUM DIAL GAUGE & BLEED VALVE (+X, +Y)
  const gaugeGroup = new THREE.Group();
  const manifoldPort = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.14, 0.18), slateMat);
  manifoldPort.position.set(0.64, footH + 0.61, 0);
  const dialCan = new THREE.Mesh(new THREE.CylinderGeometry(0.095, 0.095, 0.055, 20), steelMat);
  dialCan.rotation.x = Math.PI / 2;
  dialCan.position.set(0.66, footH + 0.74, 0.04);
  const dialFace = new THREE.Mesh(
    new THREE.CircleGeometry(0.082, 20),
    new THREE.MeshBasicMaterial({ map: createGaugeTexture() })
  );
  dialFace.position.set(0.66, footH + 0.74, 0.07);
  const bleedStem = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.024, 0.10, 12), brassMat);
  bleedStem.rotation.z = Math.PI / 2;
  bleedStem.position.set(0.74, footH + 0.60, 0);
  gaugeGroup.add(manifoldPort, dialCan, dialFace, bleedStem);
  registerInstrumentPart(root, gaugeGroup, partsMeta.spe_vacuum_gauge, handles);

  root.updateMatrixWorld(true);
  const boundingBox = new THREE.Box3().setFromObject(root);
  const triangleCount = countObjectTriangles(root);

  return { root, parts: handles, source: 'procedural', triangleCount, boundingBox };
}
