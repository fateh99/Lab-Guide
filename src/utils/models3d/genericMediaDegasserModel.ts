import * as THREE from 'three';
import type {
  Instrument3DAssembly,
  Instrument3DCameraPreset,
  Instrument3DPartHandle,
  Instrument3DPartMetadata,
} from '../../types/instrument3DModel';
import { countObjectTriangles, registerInstrumentPart } from '../instrument3DGlbLoader';

export const partsMeta: Record<string, Instrument3DPartMetadata> = {
  md_base_chassis: {
    id: 'md_base_chassis',
    nameAr: 'الهيكل السفلي المدمج وقواعد التثبيت ووحدة التحكم',
    nameEn: 'Compact Base Frame & Control Chassis',
    roleAr:
      'هيكل فولاذي مدمج واقف على أربع قواعد مانعة للاهتزاز يحتضن حاضنة الخزان ومكونات الطاقة ومنطق التحكم الرقمي.',
    roleEn:
      'Compact upright stainless and navy chassis resting on anti-vibration leveling feet, housing power electronics and the tank cradle.',
    specsAr: 'هيكل فولاذي مضغوط • قواعد تثبيت مطاطية • حماية حرارية',
    specsEn: 'Compact Stainless Frame • Leveling Feet • Insulated Bay',
    accentHex: '#1E293B',
    explodeOffset: [0, 0, 0],
  },
  md_media_tank: {
    id: 'md_media_tank',
    nameAr: 'خزان أوساط الانحلال المعزول والقلاب الداخلي',
    nameEn: 'Insulated Media Tank & Stirrer',
    roleAr:
      'خزان أسطواني معزول من الفولاذ غير القابل للصدأ مزود بنافذة معاينة شفافة لمستوى الوسط وقلاّب داخلي لضمان تجانس الحرارة والتفريغ.',
    roleEn:
      'Insulated cylindrical stainless media vessel with a clear sight window showing degassed buffer fluid and an internal stirrer shaft.',
    specsAr: 'سعة تحضير 20 لتر • نافذة معاينة مستوى • تقليب داخلي مستمر',
    specsEn: 'Insulated Stainless Vessel • Sight Glass • Internal Stirrer',
    accentHex: '#38BDF8',
    explodeOffset: [0, 0.22, 0],
  },
  md_vacuum_lid_gauge: {
    id: 'md_vacuum_lid_gauge',
    nameAr: 'الغطاء المحكم للتفريغ وصمام الأمان ومقياس الضغط',
    nameEn: 'Vacuum-Tight Lid, Relief Valve & Pressure Gauge',
    roleAr:
      'غطاء علوي سميك مزود بحشية O-Ring ومشابك قفل ومقياس ضغط تفريغ دائري وصمام تصريف أمان لضمان إزالة الهواء الذائب بالكامل.',
    roleEn:
      'Thick gasketed vacuum lid secured by twist-lock clamps, topped with a safety relief valve and an analog vacuum pressure dial.',
    specsAr: 'تفريغ حتى -0.9 bar • حشية إحكام O-Ring • صمام أمان',
    specsEn: 'Vacuum Sealed Lid • -0.9 bar Analog Gauge • Relief Valve',
    accentHex: '#0D9488',
    explodeOffset: [0, 0.44, 0.14],
  },
  md_vacuum_pump_heater: {
    id: 'md_vacuum_pump_heater',
    nameAr: 'مضخة التفريغ وكتلة التسخين الفوري المدمجة',
    nameEn: 'Vacuum Degassing Pump & Inline Heater Block',
    roleAr:
      'مجموعة جانبية تضم مضخة التفريغ الخالية من الزيت وكتلة التسخين الفوري لتدفئة الوسط إلى 37.0 °C ونزع الغازات الذائبة بكفاءة.',
    roleEn:
      'Side-mounted oil-free vacuum pump and inline stainless heater block that rapidly brings dissolution media to 37.0 °C under vacuum.',
    specsAr: 'مضخة تفريغ جافة • تسخين فوري 37.0 °C • وصلات معزولة',
    specsEn: 'Oil-Free Vacuum Pump • Inline Heater Block • Insulated Lines',
    accentHex: '#F59E0B',
    explodeOffset: [-0.32, 0.18, 0],
  },
  md_dispense_hose_nozzle: {
    id: 'md_dispense_hose_nozzle',
    nameAr: 'خرطوم التوزيع الملتف ومقياس التدفق وفوهة الحقن',
    nameEn: 'Dispensing Hose, Flowmeter & Trigger Nozzle',
    roleAr:
      'خرطوم سيليكون حلزوني مرن متصل بمقياس تدفق دقيق وفوهة تعبئة وزنادية لتوزيع 900 mL داخل كل وعاء انحلال دون تكوّن فقاعات.',
    roleEn:
      'Coiled silicone dispensing hose routed through an inline precision flowmeter to an ergonomic trigger nozzle for bubble-free 900 mL fills.',
    specsAr: 'دقة ±0.5% • مقياس تدفق لحظي • فوهة بدون فقاعات',
    specsEn: 'Coiled Silicone Hose • Inline Flowmeter • Trigger Nozzle',
    accentHex: '#06B6D4',
    explodeOffset: [0.32, 0.10, 0.18],
  },
  md_touchscreen: {
    id: 'md_touchscreen',
    nameAr: 'شاشة التحكم الرقمية باللمس (37.0 °C / 900 mL)',
    nameEn: 'Touchscreen Terminal (37.0 °C / 900 mL)',
    roleAr:
      'لوحة أمامية رقمية مائلة تعرض درجة الحرارة وحالة نزع الغاز وحجم الجرعة المحددة (900 mL) مع مؤشرات جاهزية التحضير.',
    roleEn:
      'Angled front touchscreen terminal reporting bath temperature, degassing status, and programmable dispense volume (900 mL).',
    specsAr: '37.0 °C / Degassed / 900 mL • ضبط حجم التوزيع • USP <711>',
    specsEn: '37.0 °C / Degassed / 900 mL • Preset Dispense • USP <711>',
    accentHex: '#0284C7',
    explodeOffset: [0, 0.08, 0.34],
  },
};

export const cameraPreset: Instrument3DCameraPreset = {
  viewDirection: [1.82, 0.88, 3.05],
  fovDeg: 36,
  targetHeightFill: 0.68,
  usableHeightMarginFactor: 0.94,
  targetWidthFill: 0.84,
};

function createDegasserScreenTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#07131e';
    ctx.fillRect(0, 0, 512, 256);

    ctx.strokeStyle = '#0d9488';
    ctx.lineWidth = 5;
    ctx.strokeRect(8, 8, 496, 240);

    ctx.fillStyle = '#0d9488';
    ctx.fillRect(18, 18, 476, 36);
    ctx.fillStyle = '#f8fafc';
    ctx.font = 'bold 18px ui-monospace, monospace';
    ctx.fillText('MEDIA DEGASSER  •  DISPENSER', 32, 42);

    ctx.fillStyle = '#fbbf24';
    ctx.font = 'bold 54px ui-monospace, monospace';
    ctx.fillText('37.0°C', 32, 118);

    ctx.fillStyle = '#38bdf8';
    ctx.font = 'bold 54px ui-monospace, monospace';
    ctx.fillText('900 mL', 258, 118);

    ctx.fillStyle = '#1e293b';
    ctx.fillRect(30, 140, 452, 46);
    ctx.strokeStyle = '#10b981';
    ctx.lineWidth = 2;
    ctx.strokeRect(30, 140, 452, 46);
    ctx.fillStyle = '#34d399';
    ctx.font = 'bold 26px ui-monospace, monospace';
    ctx.fillText('● STATUS: DEGASSED', 48, 172);

    ctx.fillStyle = '#94a3b8';
    ctx.font = 'bold 16px ui-monospace, monospace';
    ctx.fillText('VAC: -0.82 bar   •   READY TO DISPENSE', 32, 222);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  return tex;
}

function createVacuumGaugeTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const cx = 128;
    const cy = 128;
    ctx.fillStyle = '#f8fafc';
    ctx.beginPath();
    ctx.arc(cx, cy, 120, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = '#1e293b';
    ctx.lineWidth = 8;
    ctx.beginPath();
    ctx.arc(cx, cy, 112, 0, Math.PI * 2);
    ctx.stroke();

    // Vacuum safe arc (teal)
    ctx.strokeStyle = '#0d9488';
    ctx.lineWidth = 14;
    ctx.beginPath();
    ctx.arc(cx, cy, 86, Math.PI * 0.78, Math.PI * 1.45);
    ctx.stroke();

    // High vacuum warning arc (amber/red)
    ctx.strokeStyle = '#f59e0b';
    ctx.lineWidth = 14;
    ctx.beginPath();
    ctx.arc(cx, cy, 86, Math.PI * 1.45, Math.PI * 2.22);
    ctx.stroke();

    // Tick marks
    ctx.strokeStyle = '#0f172a';
    ctx.lineWidth = 4;
    for (let i = 0; i <= 10; i++) {
      const a = Math.PI * 0.78 + (i / 10) * Math.PI * 1.44;
      const r0 = 70;
      const r1 = i % 2 === 0 ? 96 : 86;
      ctx.beginPath();
      ctx.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0);
      ctx.lineTo(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1);
      ctx.stroke();
    }

    ctx.fillStyle = '#0f172a';
    ctx.font = 'bold 20px ui-monospace, monospace';
    ctx.textAlign = 'center';
    ctx.fillText('VACUUM', cx, 174);
    ctx.font = 'bold 18px ui-monospace, monospace';
    ctx.fillStyle = '#0d9488';
    ctx.fillText('-0.82 bar', cx, 198);

    // Needle pointing around -0.82 bar
    const needleAngle = Math.PI * 1.88;
    ctx.strokeStyle = '#dc2626';
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(cx + Math.cos(needleAngle) * 78, cy + Math.sin(needleAngle) * 78);
    ctx.stroke();

    ctx.fillStyle = '#0f172a';
    ctx.beginPath();
    ctx.arc(cx, cy, 12, 0, Math.PI * 2);
    ctx.fill();
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  return tex;
}

export function build(): Instrument3DAssembly {
  const root = new THREE.Group();
  root.name = 'generic_media_degasser_procedural';
  const handles: Instrument3DPartHandle[] = [];

  const bodyWhite = new THREE.MeshStandardMaterial({ color: 0xe6edf4, roughness: 0.30, metalness: 0.28 });
  const steelMat = new THREE.MeshStandardMaterial({ color: 0xdbe3ec, roughness: 0.20, metalness: 0.88 });
  const navyMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.42, metalness: 0.34 });
  const slateMat = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.48, metalness: 0.40 });
  const tealMat = new THREE.MeshStandardMaterial({ color: 0x0d9488, roughness: 0.28, metalness: 0.22 });
  const cyanMat = new THREE.MeshStandardMaterial({ color: 0x06b6d4, roughness: 0.26, metalness: 0.20 });
  const amberMat = new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.32, metalness: 0.24 });
  const brassMat = new THREE.MeshStandardMaterial({ color: 0xd4a34f, roughness: 0.26, metalness: 0.86 });
  const rubberMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.90 });

  const glassMat = new THREE.MeshStandardMaterial({
    color: 0xdbeafe,
    transparent: true,
    opacity: 0.34,
    roughness: 0.08,
    depthWrite: false,
    side: THREE.DoubleSide,
  });
  const mediaFluidMat = new THREE.MeshStandardMaterial({
    color: 0x38bdf8,
    transparent: true,
    opacity: 0.46,
    roughness: 0.14,
    depthWrite: false,
  });
  const hoseMat = new THREE.MeshStandardMaterial({
    color: 0x93c5fd,
    transparent: true,
    opacity: 0.72,
    roughness: 0.24,
    depthWrite: false,
  });

  const footH = 0.042;
  const plinthH = 0.30;
  const deckY = footH + plinthH; // 0.342

  // 1. COMPACT BASE FRAME & CONTROL CHASSIS (FIXED)
  const baseGroup = new THREE.Group();
  [
    [-0.25, -0.21],
    [0.25, -0.21],
    [-0.25, 0.21],
    [0.25, 0.21],
  ].forEach(([fx, fz]) => {
    const pad = new THREE.Mesh(new THREE.CylinderGeometry(0.048, 0.056, footH, 14), rubberMat);
    pad.position.set(fx, footH / 2, fz);
    const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.026, 0.02, 10), steelMat);
    stem.position.set(fx, footH + 0.008, fz);
    baseGroup.add(pad, stem);
  });

  const lowerBox = new THREE.Mesh(new THREE.BoxGeometry(0.64, plinthH - 0.04, 0.56), navyMat);
  lowerBox.position.set(0, footH + (plinthH - 0.04) / 2, 0);
  const deckPlate = new THREE.Mesh(new THREE.BoxGeometry(0.66, 0.04, 0.58), bodyWhite);
  deckPlate.position.set(0, deckY - 0.02, 0);
  const tealBelt = new THREE.Mesh(new THREE.BoxGeometry(0.668, 0.024, 0.588), tealMat);
  tealBelt.position.set(0, deckY - 0.052, 0);

  // Side intake vent louvers
  for (let i = 0; i < 4; i++) {
    const slat = new THREE.Mesh(new THREE.BoxGeometry(0.012, 0.014, 0.28), slateMat);
    slat.position.set(-0.324, footH + 0.08 + i * 0.036, 0);
    const slatR = slat.clone();
    slatR.position.x = 0.324;
    baseGroup.add(slat, slatR);
  }

  // Rear structural spine column behind tank
  const spine = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.68, 0.08), slateMat);
  spine.position.set(0, deckY + 0.34, -0.24);
  const spineTrim = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.024, 0.095), tealMat);
  spineTrim.position.set(0, deckY + 0.66, -0.24);

  // Cradle ring securing the tank bottom
  const cradle = new THREE.Mesh(new THREE.CylinderGeometry(0.236, 0.252, 0.06, 24), steelMat);
  cradle.position.set(0, deckY + 0.03, 0.01);

  baseGroup.add(lowerBox, deckPlate, tealBelt, spine, spineTrim, cradle);
  registerInstrumentPart(root, baseGroup, partsMeta.md_base_chassis, handles);

  // 2. INSULATED MEDIA TANK & STIRRER (+Y)
  const tankGroup = new THREE.Group();
  const tankBaseY = deckY + 0.06; // 0.402
  const tankH = 0.58;
  const tankR = 0.215;

  // Rear insulated stainless shell arc (open front sight window)
  const shellOuter = new THREE.Mesh(
    new THREE.CylinderGeometry(tankR, tankR, tankH, 28, 1, true, Math.PI * 0.24, Math.PI * 1.52),
    bodyWhite
  );
  shellOuter.position.set(0, tankBaseY + tankH / 2, 0.01);
  // Inner tank backing wall for solidity when viewed from front
  const shellInner = new THREE.Mesh(
    new THREE.CylinderGeometry(tankR - 0.014, tankR - 0.014, tankH, 24, 1, true, Math.PI * 0.24, Math.PI * 1.52),
    steelMat
  );
  shellInner.material.side = THREE.BackSide;
  shellInner.position.set(0, tankBaseY + tankH / 2, 0.01);

  // Bottom stainless dish
  const tankFloor = new THREE.Mesh(new THREE.CylinderGeometry(tankR, tankR - 0.01, 0.024, 24), steelMat);
  tankFloor.position.set(0, tankBaseY + 0.012, 0.01);

  // Upper and lower steel band collars framing the sight window
  const botBand = new THREE.Mesh(new THREE.TorusGeometry(tankR + 0.004, 0.012, 8, 28), steelMat);
  botBand.rotation.x = Math.PI / 2;
  botBand.position.set(0, tankBaseY + 0.03, 0.01);
  const topBand = new THREE.Mesh(new THREE.TorusGeometry(tankR + 0.004, 0.014, 8, 28), steelMat);
  topBand.rotation.x = Math.PI / 2;
  topBand.position.set(0, tankBaseY + tankH - 0.012, 0.01);

  // Transparent front sight glass pane
  const sightGlass = new THREE.Mesh(
    new THREE.CylinderGeometry(tankR - 0.004, tankR - 0.004, tankH - 0.04, 20, 1, true, -Math.PI * 0.25, Math.PI * 0.50),
    glassMat
  );
  sightGlass.position.set(0, tankBaseY + tankH / 2, 0.01);

  // Degassed buffer fluid visible inside
  const fluidH = tankH * 0.72;
  const fluidCyl = new THREE.Mesh(new THREE.CylinderGeometry(tankR - 0.022, tankR - 0.022, fluidH, 24), mediaFluidMat);
  fluidCyl.position.set(0, tankBaseY + 0.024 + fluidH / 2, 0.01);

  // Graduation tick marks on front sight edge
  for (let i = 1; i <= 4; i++) {
    const tick = new THREE.Mesh(new THREE.BoxGeometry(0.038, 0.008, 0.008), navyMat);
    tick.position.set(-0.08, tankBaseY + i * 0.11, tankR + 0.012);
    tankGroup.add(tick);
  }

  // Internal stainless stirrer shaft & pitched impeller
  const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, tankH - 0.08, 12), steelMat);
  shaft.position.set(0, tankBaseY + tankH / 2, 0.01);
  const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.026, 0.026, 0.036, 12), slateMat);
  hub.position.set(0, tankBaseY + 0.15, 0.01);
  for (let b = 0; b < 3; b++) {
    const ang = (b * Math.PI * 2) / 3;
    const blade = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.008, 0.032), steelMat);
    blade.position.set(Math.cos(ang) * 0.06, tankBaseY + 0.15, 0.01 + Math.sin(ang) * 0.06);
    blade.rotation.y = -ang;
    blade.rotation.x = 0.28;
    tankGroup.add(blade);
  }

  tankGroup.add(shellOuter, shellInner, tankFloor, botBand, topBand, sightGlass, fluidCyl, shaft, hub);
  registerInstrumentPart(root, tankGroup, partsMeta.md_media_tank, handles);

  // 3. VACUUM-TIGHT LID, RELIEF VALVE & PRESSURE GAUGE (+Y, +Z)
  const lidGroup = new THREE.Group();
  const lidY = tankBaseY + tankH; // 0.982

  const gasket = new THREE.Mesh(new THREE.TorusGeometry(tankR + 0.002, 0.014, 10, 28), rubberMat);
  gasket.rotation.x = Math.PI / 2;
  gasket.position.set(0, lidY, 0.01);

  const lidDisc = new THREE.Mesh(new THREE.CylinderGeometry(tankR + 0.018, tankR + 0.022, 0.044, 28), steelMat);
  lidDisc.position.set(0, lidY + 0.024, 0.01);
  const lidDome = new THREE.Mesh(
    new THREE.SphereGeometry(tankR - 0.01, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2),
    bodyWhite
  );
  lidDome.scale.set(1, 0.34, 1);
  lidDome.position.set(0, lidY + 0.042, 0.01);

  // 4 perimeter twist-lock clamps
  [0.55, 2.55, 3.70, 5.70].forEach((a) => {
    const clamp = new THREE.Mesh(new THREE.BoxGeometry(0.036, 0.056, 0.028), tealMat);
    clamp.position.set(Math.cos(a) * (tankR + 0.024), lidY + 0.018, 0.01 + Math.sin(a) * (tankR + 0.024));
    clamp.rotation.y = -a;
    lidGroup.add(clamp);
  });

  // Top motor/stirrer boss
  const motorBoss = new THREE.Mesh(new THREE.CylinderGeometry(0.058, 0.064, 0.078, 16), navyMat);
  motorBoss.position.set(0, lidY + 0.115, 0.01);
  const motorCap = new THREE.Mesh(new THREE.CylinderGeometry(0.060, 0.060, 0.016, 16), tealMat);
  motorCap.position.set(0, lidY + 0.158, 0.01);

  // Safety relief valve (brass/steel)
  const valveStem = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.018, 0.075, 10), brassMat);
  valveStem.position.set(-0.11, lidY + 0.105, -0.04);
  const valveKnob = new THREE.Mesh(new THREE.CylinderGeometry(0.026, 0.024, 0.022, 12), amberMat);
  valveKnob.position.set(-0.11, lidY + 0.148, -0.04);

  // Analog round vacuum pressure gauge facing forward
  const gStem = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.088, 10), steelMat);
  gStem.position.set(0.11, lidY + 0.105, 0.06);
  const gCase = new THREE.Mesh(new THREE.CylinderGeometry(0.062, 0.062, 0.032, 22), navyMat);
  gCase.rotation.x = Math.PI / 2;
  gCase.position.set(0.11, lidY + 0.175, 0.06);
  const gRim = new THREE.Mesh(new THREE.TorusGeometry(0.062, 0.006, 8, 22), steelMat);
  gRim.position.set(0.11, lidY + 0.175, 0.076);
  const gDial = new THREE.Mesh(
    new THREE.CircleGeometry(0.056, 22),
    new THREE.MeshBasicMaterial({ map: createVacuumGaugeTexture() })
  );
  gDial.position.set(0.11, lidY + 0.175, 0.079);

  lidGroup.add(gasket, lidDisc, lidDome, motorBoss, motorCap, valveStem, valveKnob, gStem, gCase, gRim, gDial);
  registerInstrumentPart(root, lidGroup, partsMeta.md_vacuum_lid_gauge, handles);

  // 4. VACUUM DEGASSING PUMP & INLINE HEATER BLOCK (-X, +Y)
  const pumpGroup = new THREE.Group();
  const pumpBody = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.24, 0.26), navyMat);
  pumpBody.position.set(-0.34, deckY + 0.14, -0.02);
  const pumpFinCap = new THREE.Mesh(new THREE.BoxGeometry(0.17, 0.026, 0.27), slateMat);
  pumpFinCap.position.set(-0.34, deckY + 0.265, -0.02);

  // Finned vacuum motor drum
  const motorDrum = new THREE.Mesh(new THREE.CylinderGeometry(0.068, 0.068, 0.17, 16), slateMat);
  motorDrum.rotation.x = Math.PI / 2;
  motorDrum.position.set(-0.34, deckY + 0.13, 0.02);
  for (let r = 0; r < 3; r++) {
    const fin = new THREE.Mesh(new THREE.TorusGeometry(0.072, 0.006, 6, 16), steelMat);
    fin.position.set(-0.34, deckY + 0.13, -0.03 + r * 0.05);
    pumpGroup.add(fin);
  }

  // Inline stainless heater cartridge column above pump
  const heaterCyl = new THREE.Mesh(new THREE.CylinderGeometry(0.056, 0.056, 0.26, 16), steelMat);
  heaterCyl.position.set(-0.33, deckY + 0.42, -0.06);
  const heatBandA = new THREE.Mesh(new THREE.CylinderGeometry(0.060, 0.060, 0.028, 16), amberMat);
  heatBandA.position.set(-0.33, deckY + 0.35, -0.06);
  const heatBandB = heatBandA.clone();
  heatBandB.position.y = deckY + 0.49;

  // Curved silicone vacuum/transfer line from heater to tank lid
  const vacCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-0.33, deckY + 0.55, -0.06),
    new THREE.Vector3(-0.30, lidY + 0.06, -0.06),
    new THREE.Vector3(-0.18, lidY + 0.09, -0.04),
    new THREE.Vector3(-0.12, lidY + 0.045, -0.03),
  ]);
  const vacTube = new THREE.Mesh(new THREE.TubeGeometry(vacCurve, 18, 0.013, 8, false), hoseMat);

  // Mounting bracket linking pump to chassis
  const pBracket = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.04, 0.22), steelMat);
  pBracket.position.set(-0.27, deckY + 0.04, -0.02);

  pumpGroup.add(pumpBody, pumpFinCap, motorDrum, heaterCyl, heatBandA, heatBandB, vacTube, pBracket);
  registerInstrumentPart(root, pumpGroup, partsMeta.md_vacuum_pump_heater, handles);

  // 5. DISPENSING HOSE, FLOWMETER & TRIGGER NOZZLE (+X, +Z)
  const hoseGroup = new THREE.Group();

  // Outlet elbow & inline flowmeter module
  const outletPipe = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.016, 0.14, 10), steelMat);
  outletPipe.rotation.z = Math.PI / 2;
  outletPipe.position.set(0.28, deckY + 0.14, 0.04);

  const flowBody = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.20, 0.11), navyMat);
  flowBody.position.set(0.35, deckY + 0.22, 0.04);
  const flowWindow = new THREE.Mesh(new THREE.CylinderGeometry(0.026, 0.026, 0.14, 12), cyanMat);
  flowWindow.position.set(0.35, deckY + 0.22, 0.082);
  const flowTop = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.024, 0.12), tealMat);
  flowTop.position.set(0.35, deckY + 0.325, 0.04);

  // Helical coiled dispensing hose
  const coilPts: THREE.Vector3[] = [];
  const coilSteps = 34;
  for (let i = 0; i <= coilSteps; i++) {
    const t = i / coilSteps;
    const angle = t * Math.PI * 5.0;
    const y = deckY + 0.33 + t * 0.28;
    const x = 0.36 + Math.cos(angle) * 0.056;
    const z = 0.04 + Math.sin(angle) * 0.056;
    coilPts.push(new THREE.Vector3(x, y, z));
  }
  // Route top of coil forward into holster nozzle
  coilPts.push(new THREE.Vector3(0.38, deckY + 0.65, 0.10));
  coilPts.push(new THREE.Vector3(0.38, deckY + 0.60, 0.16));
  const coilTube = new THREE.Mesh(
    new THREE.TubeGeometry(new THREE.CatmullRomCurve3(coilPts), 48, 0.011, 7, false),
    hoseMat
  );

  // Stainless holster bracket on upper right of tank
  const holster = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.06, 0.09), steelMat);
  holster.position.set(0.36, deckY + 0.50, 0.15);

  // Ergonomic trigger dispensing nozzle
  const grip = new THREE.Mesh(new THREE.BoxGeometry(0.042, 0.15, 0.058), navyMat);
  grip.position.set(0.38, deckY + 0.52, 0.17);
  grip.rotation.x = 0.22;
  const trigger = new THREE.Mesh(new THREE.BoxGeometry(0.022, 0.068, 0.024), tealMat);
  trigger.position.set(0.38, deckY + 0.51, 0.205);
  trigger.rotation.x = 0.35;
  const barrel = new THREE.Mesh(new THREE.CylinderGeometry(0.013, 0.017, 0.16, 10), steelMat);
  barrel.rotation.x = Math.PI / 2 - 0.18;
  barrel.position.set(0.38, deckY + 0.59, 0.24);
  const tip = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.012, 0.05, 8), cyanMat);
  tip.rotation.x = Math.PI / 2 - 0.18;
  tip.position.set(0.38, deckY + 0.576, 0.33);

  hoseGroup.add(outletPipe, flowBody, flowWindow, flowTop, coilTube, holster, grip, trigger, barrel, tip);
  registerInstrumentPart(root, hoseGroup, partsMeta.md_dispense_hose_nozzle, handles);

  // 6. TOUCHSCREEN TERMINAL (37.0 °C / 900 mL) (+Z)
  const uiGroup = new THREE.Group();
  const scrPivot = new THREE.Group();
  scrPivot.position.set(0, footH + 0.145, 0.295);
  scrPivot.rotation.x = -0.28;
  const bezel = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.22, 0.036), navyMat);
  const trim = new THREE.Mesh(new THREE.BoxGeometry(0.474, 0.018, 0.042), tealMat);
  trim.position.set(0, -0.108, 0);
  const lcd = new THREE.Mesh(
    new THREE.PlaneGeometry(0.40, 0.185),
    new THREE.MeshBasicMaterial({ map: createDegasserScreenTexture() })
  );
  lcd.position.set(0, 0.004, 0.020);
  scrPivot.add(bezel, trim, lcd);
  uiGroup.add(scrPivot);
  registerInstrumentPart(root, uiGroup, partsMeta.md_touchscreen, handles);

  root.updateMatrixWorld(true);
  const boundingBox = new THREE.Box3().setFromObject(root);
  const triangleCount = countObjectTriangles(root);

  return { root, parts: handles, source: 'procedural', triangleCount, boundingBox };
}
