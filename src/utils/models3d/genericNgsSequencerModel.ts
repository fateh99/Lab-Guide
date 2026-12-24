import * as THREE from 'three';
import type {
  Instrument3DAssembly,
  Instrument3DCameraPreset,
  Instrument3DPartHandle,
  Instrument3DPartMetadata,
} from '../../types/instrument3DModel';
import { countObjectTriangles, registerInstrumentPart } from '../instrument3DGlbLoader';

export const partsMeta: Record<string, Instrument3DPartMetadata> = {
  ngs_chassis_base: {
    id: 'ngs_chassis_base',
    nameAr: 'الهيكل المكتبي المنحني وقاعدة التبريد والحوسبة',
    nameEn: 'Curved Benchtop Chassis & Thermal/Compute Base',
    roleAr:
      'هيكل مكتبي انسيابي باللون الأبيض اللؤلؤي والكحلي مع شريط LED فيروزي ناعم يضم وحدة التبريد الداخلي والحاسوب المدمج لمعالجة بيانات القراءة.',
    roleEn:
      'Ultra-modern curved pearl-white and navy benchtop chassis with soft teal LED trim housing thermal control, internal chiller, and primary-analysis compute.',
    specsAr: 'هيكل منحني • تبريد داخلي • حوسبة مدمجة',
    specsEn: 'Curved Chassis • Thermal Control • Onboard Compute',
    accentHex: '#1E293B',
    explodeOffset: [0, 0, 0],
  },
  ngs_front_doors: {
    id: 'ngs_front_doors',
    nameAr: 'الأبواب الأمامية وغطاء حجرة شريحة التدفق المفصلي',
    nameEn: 'Front Access Doors & Hinged Flow-Cell Bay Cover',
    roleAr:
      'واجهة أمامية زجاجية داكنة تضم غطاء حجرة شريحة التدفق العلوي المفصلي وباب درج خرطوشة الكواشف السفلي المحكم.',
    roleEn:
      'Sleek dark glass front fascia combining the hinged upper flow-cell bay cover and sealed lower SBS reagent cartridge access door.',
    specsAr: 'زجاج كحلي داكن • أبواب مفصلية محكمة',
    specsEn: 'Dark Navy Glass • Hinged Flow-Cell & Reagent Doors',
    accentHex: '#38BDF8',
    explodeOffset: [0, 0, 0.24],
  },
  ngs_flow_cell: {
    id: 'ngs_flow_cell',
    nameAr: 'شريحة التدفق الزجاجية الدقيقة ومنصة التفريغ',
    nameEn: 'Microfluidic Glass Flow Cell & Vacuum Stage',
    roleAr:
      'شريحة تدفق زجاجية دقيقة تحتوي مسارات الميكروفلويديك المطلية بالبادئات ومثبتة على منصة تفريغ حرارية لتضخيم وقراءة العناقيد الجينية.',
    roleEn:
      'Patterned microfluidic glass flow cell clamped to a precision temperature-controlled vacuum stage for clonal cluster generation and SBS imaging.',
    specsAr: 'شريحة زجاجية دقيقة • منصة تفريغ حرارية',
    specsEn: 'Glass Flow Cell • Thermal Vacuum Stage',
    accentHex: '#06B6D4',
    explodeOffset: [0, 0.14, 0.18],
  },
  ngs_reagent_cartridge: {
    id: 'ngs_reagent_cartridge',
    nameAr: 'خرطوشة كواشف SBS ومحلول الدمج وعبوة النفايات',
    nameEn: 'SBS Reagent Cartridge, Incorporation Buffer & Waste Bottle',
    roleAr:
      'خرطوشة الكواشف الجاهزة المرمّزة لونياً (SBS) مع زجاجة محلول الدمج ومنفذ عبوة النفايات السائلة المبرّدة داخل الدرج الأمامي.',
    roleEn:
      'Color-coded pre-filled SBS reagent cartridge paired with the incorporation buffer reservoir and integrated liquid waste bottle inside the chilled bay.',
    specsAr: 'خرطوشة SBS • محلول دمج • عبوة نفايات',
    specsEn: 'SBS Cartridge • Incorporation Buffer • Waste Bottle',
    accentHex: '#0D9488',
    explodeOffset: [-0.15, 0.0, 0.18],
  },
  ngs_optics_module: {
    id: 'ngs_optics_module',
    nameAr: 'وحدة البصريات الفلورية ثنائية القناة وكاميرا sCMOS',
    nameEn: 'Dual-Channel Fluorescence Optics & Camera Module (sCMOS)',
    roleAr:
      'نظام تصوير فلوري ثنائي القناة عالي السرعة مع عدسات موضوعية ومكعب فصل طيفي وكاميرا sCMOS لالتقاط إشارات النيوكليوتيدات بدقة Q30 عالية.',
    roleEn:
      'High-speed dual-channel fluorescence optical engine with objective barrels, dichroic beam splitter, and sCMOS camera resolving dense SBS clusters.',
    specsAr: 'بصريات ثنائية القناة • كاميرا sCMOS عالية الدقة',
    specsEn: 'Dual-Channel Optics • sCMOS Imaging Engine',
    accentHex: '#8B5CF6',
    explodeOffset: [0, 0.22, -0.02],
  },
  ngs_fluidics_pump: {
    id: 'ngs_fluidics_pump',
    nameAr: 'مضخة الحقنة الدقيقة والصمام الدوّار للسوائل',
    nameEn: 'Microfluidic Syringe Pump & Rotary Valve',
    roleAr:
      'صمام توزيع دوّار متعدد المنافذ ومضخة حقنة عالية الدقة لسحب وتوجيه كواشف التفاعل والغسيل عبر شريحة التدفق بالتتابع الزمني.',
    roleEn:
      'Multi-port rotary selection valve paired with a precision microfluidic syringe pump metering SBS chemistry and wash cycles across the flow cell.',
    specsAr: 'صمام دوّار متعدد المنافذ • مضخة حقنة دقيقة',
    specsEn: 'Multi-Port Rotary Valve • Precision Syringe Pump',
    accentHex: '#0284C7',
    explodeOffset: [0.15, 0.12, 0.02],
  },
  ngs_touchscreen: {
    id: 'ngs_touchscreen',
    nameAr: 'شاشة الحالة الأمامية (Q30 / تقدّم الدورات)',
    nameEn: 'Front Status Touchscreen (Q30 / Cycle Progress)',
    roleAr:
      'شاشة لمس عريضة مائلة تعرض نسبة الجودة Q30 وتقدّم دورات القراءة (Read 1 / Cycle 150/150) وإنتاجية الشريحة بالزمن الحقيقي.',
    roleEn:
      'Large sloped capacitive touchscreen reporting real-time Q30 base-quality score, cycle progress (Read 1 / Cycle 150/150), and yield metrics.',
    specsAr: 'مؤشر Q30: 92.4% • Read 1 / 150/150',
    specsEn: 'Q30: 92.4% • Read 1 / Cycle 150/150',
    accentHex: '#10B981',
    explodeOffset: [0.14, 0.02, 0.22],
  },
};

export const cameraPreset: Instrument3DCameraPreset = {
  viewDirection: [1.85, 1.08, 3.0],
  fovDeg: 36,
  targetHeightFill: 0.64,
  usableHeightMarginFactor: 0.94,
  targetWidthFill: 0.86,
};

function createNgsScreenTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 176;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#06131f';
    ctx.fillRect(0, 0, 256, 176);
    ctx.strokeStyle = '#14b8a6';
    ctx.lineWidth = 3;
    ctx.strokeRect(4, 4, 248, 168);

    ctx.fillStyle = '#0c2739';
    ctx.fillRect(8, 8, 240, 26);
    ctx.fillStyle = '#5eead4';
    ctx.font = 'bold 12px monospace';
    ctx.fillText('NGS SBS  •  SEQUENCING', 14, 25);

    ctx.fillStyle = '#38bdf8';
    ctx.font = 'bold 28px monospace';
    ctx.fillText('Q30 92.4%', 16, 68);

    ctx.fillStyle = '#f8fafc';
    ctx.font = 'bold 14px monospace';
    ctx.fillText('Read 1  •  Cycle 150/150', 16, 94);

    // Progress bar
    ctx.fillStyle = '#1e293b';
    ctx.fillRect(16, 104, 224, 14);
    const barGrad = ctx.createLinearGradient(16, 0, 240, 0);
    barGrad.addColorStop(0, '#0d9488');
    barGrad.addColorStop(1, '#38bdf8');
    ctx.fillStyle = barGrad;
    ctx.fillRect(16, 104, 212, 14);

    // Mini 2-channel cluster bars
    const bars = [
      { label: 'A', col: '#22c55e', w: 58 },
      { label: 'C', col: '#38bdf8', w: 52 },
      { label: 'G', col: '#cbd5e1', w: 48 },
      { label: 'T', col: '#ef4444', w: 55 },
    ];
    bars.forEach((b, i) => {
      const y = 128 + i * 11;
      ctx.fillStyle = '#94a3b8';
      ctx.font = '10px monospace';
      ctx.fillText(b.label, 16, y + 8);
      ctx.fillStyle = b.col;
      ctx.fillRect(30, y + 1, b.w, 6);
    });

    ctx.fillStyle = '#5eead4';
    ctx.font = '11px monospace';
    ctx.fillText('Yield: 28.6 GB', 124, 144);
    ctx.fillStyle = '#94a3b8';
    ctx.fillText('Clusters PF: 88.2%', 124, 160);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createFlowCellTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 96;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#082f49';
    ctx.fillRect(0, 0, 256, 96);
    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 2;
    ctx.strokeRect(4, 4, 248, 88);

    // 4 patterned microfluidic lanes
    for (let lane = 0; lane < 4; lane++) {
      const y = 16 + lane * 18;
      ctx.fillStyle = '#0ea5e9';
      ctx.fillRect(24, y, 208, 10);
      ctx.fillStyle = '#bae6fd';
      for (let d = 0; d < 18; d++) {
        ctx.fillRect(30 + d * 11, y + 3, 5, 4);
      }
      // Ports
      ctx.fillStyle = '#14b8a6';
      ctx.beginPath();
      ctx.arc(16, y + 5, 4, 0, Math.PI * 2);
      ctx.arc(240, y + 5, 4, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function build(): Instrument3DAssembly {
  const root = new THREE.Group();
  root.name = 'generic_ngs_sequencer';
  const handles: Instrument3DPartHandle[] = [];

  // Shared materials (NO transmission, NO Bloom)
  const pearlWhiteMat = new THREE.MeshStandardMaterial({
    color: 0xf8fafc,
    roughness: 0.28,
    metalness: 0.08,
  });
  const softGreyMat = new THREE.MeshStandardMaterial({
    color: 0xe2e8f0,
    roughness: 0.38,
    metalness: 0.1,
  });
  const navyMat = new THREE.MeshStandardMaterial({
    color: 0x0f172a,
    roughness: 0.3,
    metalness: 0.24,
  });
  const darkMetalMat = new THREE.MeshStandardMaterial({
    color: 0x1e293b,
    roughness: 0.26,
    metalness: 0.65,
  });
  const metalMat = new THREE.MeshStandardMaterial({
    color: 0xcbd5e1,
    roughness: 0.22,
    metalness: 0.85,
  });
  const tealMat = new THREE.MeshStandardMaterial({
    color: 0x0d9488,
    roughness: 0.3,
    metalness: 0.2,
  });
  const ledCyanMat = new THREE.MeshStandardMaterial({
    color: 0x2dd4bf,
    emissive: 0x0d9488,
    emissiveIntensity: 0.65,
    roughness: 0.24,
    metalness: 0.0,
  });
  const opticalGlowMat = new THREE.MeshStandardMaterial({
    color: 0x38bdf8,
    emissive: 0x0284c7,
    emissiveIntensity: 0.6,
    roughness: 0.22,
    metalness: 0.0,
  });
  const darkGlassMat = new THREE.MeshStandardMaterial({
    color: 0x0f172a,
    roughness: 0.14,
    metalness: 0.12,
    transparent: true,
    opacity: 0.36,
    depthWrite: false,
  });
  const amberWasteMat = new THREE.MeshStandardMaterial({
    color: 0xd97706,
    roughness: 0.26,
    metalness: 0.04,
    transparent: true,
    opacity: 0.55,
    depthWrite: false,
  });

  // ── 1) Curved Benchtop Chassis & Thermal/Compute Base (Fixed) ────
  const chassisGroup = new THREE.Group();
  chassisGroup.name = 'ngs_chassis_base';

  // Rubber leveling feet
  const footGeo = new THREE.CylinderGeometry(0.028, 0.032, 0.018, 12);
  for (const fx of [-0.3, 0.3]) {
    for (const fz of [-0.19, 0.19]) {
      const foot = new THREE.Mesh(footGeo, navyMat);
      foot.position.set(fx, 0.009, fz);
      chassisGroup.add(foot);
    }
  }

  // Dark recessed plinth base
  const plinth = new THREE.Mesh(new THREE.BoxGeometry(0.74, 0.056, 0.50), navyMat);
  plinth.position.set(0, 0.046, 0);
  chassisGroup.add(plinth);

  // Curved rear shell profile (rotated -PI/2 around Y so local +X faces world +Z)
  const rearProfile = new THREE.Shape();
  rearProfile.moveTo(-0.25, 0.074);
  rearProfile.lineTo(0.0, 0.074);
  rearProfile.lineTo(0.0, 0.535);
  rearProfile.lineTo(-0.20, 0.535);
  rearProfile.quadraticCurveTo(-0.25, 0.535, -0.25, 0.47);
  rearProfile.closePath();

  const rearBody = new THREE.Mesh(
    new THREE.ExtrudeGeometry(rearProfile, { depth: 0.76, bevelEnabled: false, curveSegments: 12 }),
    pearlWhiteMat
  );
  rearBody.rotation.y = -Math.PI / 2;
  rearBody.position.set(0.38, 0, 0);
  chassisGroup.add(rearBody);

  // Curved left & right side cheeks framing the open front bay cavity
  const cheekProfile = new THREE.Shape();
  cheekProfile.moveTo(-0.02, 0.074);
  cheekProfile.lineTo(0.24, 0.074);
  cheekProfile.lineTo(0.24, 0.36);
  cheekProfile.quadraticCurveTo(0.23, 0.50, 0.08, 0.535);
  cheekProfile.lineTo(-0.02, 0.535);
  cheekProfile.closePath();

  const cheekGeo = new THREE.ExtrudeGeometry(cheekProfile, {
    depth: 0.044,
    bevelEnabled: false,
    curveSegments: 12,
  });
  const leftCheek = new THREE.Mesh(cheekGeo, pearlWhiteMat);
  leftCheek.rotation.y = -Math.PI / 2;
  leftCheek.position.set(-0.336, 0, 0);
  const rightCheek = new THREE.Mesh(cheekGeo, pearlWhiteMat);
  rightCheek.rotation.y = -Math.PI / 2;
  rightCheek.position.set(0.38, 0, 0);
  chassisGroup.add(leftCheek, rightCheek);

  // Curved top roof brow wrapping forward over the optics & flow cell bay
  const roofProfile = new THREE.Shape();
  roofProfile.moveTo(-0.02, 0.468);
  roofProfile.lineTo(0.235, 0.468);
  roofProfile.quadraticCurveTo(0.20, 0.515, 0.08, 0.535);
  roofProfile.lineTo(-0.02, 0.535);
  roofProfile.closePath();
  const topBrow = new THREE.Mesh(
    new THREE.ExtrudeGeometry(roofProfile, { depth: 0.676, bevelEnabled: false, curveSegments: 10 }),
    pearlWhiteMat
  );
  topBrow.rotation.y = -Math.PI / 2;
  topBrow.position.set(0.338, 0, 0);
  chassisGroup.add(topBrow);

  // Dark navy recessed interior bay backing
  const bayBack = new THREE.Mesh(new THREE.BoxGeometry(0.672, 0.39, 0.02), darkMetalMat);
  bayBack.position.set(0, 0.272, 0.008);
  chassisGroup.add(bayBack);

  // Right-side solid fascia strip behind the touchscreen bezel
  const rightFascia = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.38, 0.018), navyMat);
  rightFascia.position.set(0.23, 0.27, 0.228);
  chassisGroup.add(rightFascia);

  // Mid shelf dividing lower reagent bay and upper flow-cell/optics bay
  const midShelf = new THREE.Mesh(new THREE.BoxGeometry(0.672, 0.02, 0.22), softGreyMat);
  midShelf.position.set(0, 0.295, 0.11);
  chassisGroup.add(midShelf);

  // Soft teal/cyan LED signature strip wrapping across the front brow
  const ledStrip = new THREE.Mesh(new THREE.BoxGeometry(0.64, 0.012, 0.012), ledCyanMat);
  ledStrip.position.set(0, 0.468, 0.234);
  chassisGroup.add(ledStrip);

  // Side cooling vent louvers
  for (let v = 0; v < 5; v++) {
    const vent = new THREE.Mesh(new THREE.BoxGeometry(0.008, 0.014, 0.18), softGreyMat);
    vent.position.set(-0.382, 0.15 + v * 0.036, -0.08);
    chassisGroup.add(vent);
  }

  registerInstrumentPart(root, chassisGroup, partsMeta.ngs_chassis_base, handles);

  // ── 2) Front Access Doors & Hinged Flow-Cell Bay Cover (+Z) ──────
  const doorsGroup = new THREE.Group();
  doorsGroup.name = 'ngs_front_doors';

  // Upper hinged flow-cell bay glass cover (left/center)
  const upperFrame = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.14, 0.018), darkGlassMat);
  upperFrame.position.set(-0.11, 0.38, 0.238);
  const upperLip = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.016, 0.024), navyMat);
  upperLip.position.set(-0.11, 0.45, 0.238);
  const upperHandle = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.01, 0.02), tealMat);
  upperHandle.position.set(-0.11, 0.318, 0.25);
  doorsGroup.add(upperFrame, upperLip, upperHandle);

  // Lower reagent cartridge drawer front door (left/center)
  const lowerDoor = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.195, 0.02), navyMat);
  lowerDoor.position.set(-0.11, 0.185, 0.236);
  const lowerGlass = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.09, 0.012), darkGlassMat);
  lowerGlass.position.set(-0.11, 0.195, 0.244);
  const lowerHandle = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.012, 0.022), metalMat);
  lowerHandle.position.set(-0.11, 0.268, 0.252);
  doorsGroup.add(lowerDoor, lowerGlass, lowerHandle);

  registerInstrumentPart(root, doorsGroup, partsMeta.ngs_front_doors, handles);

  // ── 3) Microfluidic Glass Flow Cell & Vacuum Stage (+Y, +Z) ──────
  const fcGroup = new THREE.Group();
  fcGroup.name = 'ngs_flow_cell';

  const vacuumStage = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.026, 0.145), darkMetalMat);
  vacuumStage.position.set(-0.11, 0.322, 0.105);
  fcGroup.add(vacuumStage);

  // Clamp rails
  const clampGeo = new THREE.BoxGeometry(0.27, 0.012, 0.016);
  const clampF = new THREE.Mesh(clampGeo, metalMat);
  clampF.position.set(-0.11, 0.34, 0.162);
  const clampB = new THREE.Mesh(clampGeo, metalMat);
  clampB.position.set(-0.11, 0.34, 0.048);
  fcGroup.add(clampF, clampB);

  // Microfluidic patterned glass Flow Cell chip
  const chipGlass = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.01, 0.088), opticalGlowMat);
  chipGlass.position.set(-0.11, 0.34, 0.105);
  const chipFace = new THREE.Mesh(
    new THREE.PlaneGeometry(0.214, 0.082),
    new THREE.MeshBasicMaterial({ map: createFlowCellTexture() })
  );
  chipFace.rotation.x = -Math.PI / 2;
  chipFace.position.set(-0.11, 0.346, 0.105);
  fcGroup.add(chipGlass, chipFace);

  registerInstrumentPart(root, fcGroup, partsMeta.ngs_flow_cell, handles);

  // ── 4) SBS Reagent Cartridge, Incorporation Buffer & Waste (-X, +Z) ─
  const rgtGroup = new THREE.Group();
  rgtGroup.name = 'ngs_reagent_cartridge';

  // SBS Reagent Cartridge body
  const cartBody = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.115, 0.165), pearlWhiteMat);
  cartBody.position.set(-0.165, 0.145, 0.095);
  const cartTop = new THREE.Mesh(new THREE.BoxGeometry(0.242, 0.016, 0.167), navyMat);
  cartTop.position.set(-0.165, 0.205, 0.095);
  rgtGroup.add(cartBody, cartTop);

  // Color-coded SBS reagent foil ports
  const portColors = [0xef4444, 0x3b82f6, 0x10b981, 0xf59e0b, 0x06b6d4];
  portColors.forEach((col, i) => {
    const cap = new THREE.Mesh(
      new THREE.CylinderGeometry(0.016, 0.016, 0.018, 12),
      new THREE.MeshStandardMaterial({ color: col, roughness: 0.32, metalness: 0.1 })
    );
    cap.position.set(-0.245 + i * 0.04, 0.22, 0.095);
    rgtGroup.add(cap);
  });

  // Incorporation Buffer bottle
  const incBottle = new THREE.Mesh(new THREE.BoxGeometry(0.068, 0.125, 0.10), softGreyMat);
  incBottle.position.set(0.015, 0.15, 0.085);
  const incCap = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.02, 12), tealMat);
  incCap.position.set(0.015, 0.222, 0.085);
  rgtGroup.add(incBottle, incCap);

  // Translucent amber Waste Bottle
  const wasteBottle = new THREE.Mesh(new THREE.BoxGeometry(0.078, 0.138, 0.115), amberWasteMat);
  wasteBottle.position.set(0.11, 0.156, 0.085);
  const wasteCap = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.02, 12), navyMat);
  wasteCap.position.set(0.11, 0.234, 0.085);
  rgtGroup.add(wasteBottle, wasteCap);

  registerInstrumentPart(root, rgtGroup, partsMeta.ngs_reagent_cartridge, handles);

  // ── 5) Dual-Channel Fluorescence Optics & sCMOS Camera (+Y) ──────
  const optGroup = new THREE.Group();
  optGroup.name = 'ngs_optics_module';

  const optHousing = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.115, 0.15), darkMetalMat);
  optHousing.position.set(-0.08, 0.435, 0.06);
  optGroup.add(optHousing);

  // Dual objective barrels aimed down at the flow cell
  for (let b = 0; b < 2; b++) {
    const barrel = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.018, 0.055, 16), metalMat);
    barrel.position.set(-0.135 + b * 0.08, 0.365, 0.105);
    const lensRing = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.008, 16), opticalGlowMat);
    lensRing.position.set(-0.135 + b * 0.08, 0.34, 0.105);
    optGroup.add(barrel, lensRing);
  }

  // sCMOS cooling fins on top of optics housing
  const finGeo = new THREE.BoxGeometry(0.008, 0.026, 0.12);
  for (let f = 0; f < 6; f++) {
    const fin = new THREE.Mesh(finGeo, metalMat);
    fin.position.set(-0.16 + f * 0.032, 0.502, 0.06);
    optGroup.add(fin);
  }

  registerInstrumentPart(root, optGroup, partsMeta.ngs_optics_module, handles);

  // ── 6) Microfluidic Syringe Pump & Rotary Valve (+X, +Y) ─────────
  const fluidGroup = new THREE.Group();
  fluidGroup.name = 'ngs_fluidics_pump';

  const pumpMount = new THREE.Mesh(new THREE.BoxGeometry(0.115, 0.14, 0.12), darkMetalMat);
  pumpMount.position.set(0.23, 0.38, 0.07);
  fluidGroup.add(pumpMount);

  const valveDisk = new THREE.Mesh(new THREE.CylinderGeometry(0.038, 0.038, 0.028, 18), metalMat);
  valveDisk.rotation.x = Math.PI / 2;
  valveDisk.position.set(0.23, 0.405, 0.142);
  const valveHub = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, 0.034, 12), tealMat);
  valveHub.rotation.x = Math.PI / 2;
  valveHub.position.set(0.23, 0.405, 0.144);
  fluidGroup.add(valveDisk, valveHub);

  // Syringe cylinder alongside pump mount
  const syringe = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.016, 0.095, 14), softGreyMat);
  syringe.position.set(0.23, 0.22, 0.11);
  const plunger = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, 0.065, 10), metalMat);
  plunger.position.set(0.23, 0.15, 0.11);
  fluidGroup.add(syringe, plunger);

  registerInstrumentPart(root, fluidGroup, partsMeta.ngs_fluidics_pump, handles);

  // ── 7) Front Status Touchscreen (Q30 / Cycle Progress) (+X, +Z) ──
  const screenGroup = new THREE.Group();
  screenGroup.name = 'ngs_touchscreen';

  const screenBezel = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.17, 0.024), navyMat);
  screenBezel.position.set(0.235, 0.315, 0.248);
  screenBezel.rotation.x = -0.14;
  const lcdPlane = new THREE.Mesh(
    new THREE.PlaneGeometry(0.216, 0.146),
    new THREE.MeshBasicMaterial({ map: createNgsScreenTexture() })
  );
  lcdPlane.position.set(0.235, 0.317, 0.2615);
  lcdPlane.rotation.x = -0.14;
  screenGroup.add(screenBezel, lcdPlane);

  registerInstrumentPart(root, screenGroup, partsMeta.ngs_touchscreen, handles);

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
