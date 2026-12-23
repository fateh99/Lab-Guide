import * as THREE from 'three';
import type {
  Instrument3DAssembly,
  Instrument3DCameraPreset,
  Instrument3DPartHandle,
  Instrument3DPartMetadata,
} from '../../types/instrument3DModel';
import { countObjectTriangles, registerInstrumentPart } from '../instrument3DGlbLoader';

export const partsMeta: Record<string, Instrument3DPartMetadata> = {
  auto_dual_chassis: {
    id: 'auto_dual_chassis',
    nameAr: 'الهيكل المزدوج ومقسم العزل الفيزيائي بين المسارين',
    nameEn: 'Dual Chamber Chassis & Clean/Waste Barrier',
    roleAr:
      'محطة تعقيم مزدوجة تفصل فيزيائياً تماماً بين أوتوكلاف الأوساط النظيفة يساراً (أبيض/فيروزي) وأوتوكلاف النفايات البيولوجية يميناً (كحلي/عنبري) لمنع التلوث المتبادل.',
    roleEn:
      'Dual-chamber station enforcing strict physical separation between the clean media autoclave (left, white/teal) and the biohazard waste autoclave (right, dark/amber).',
    specsAr: 'فصل تام بين المسارين • حاجز عزل مركزي • 121 °C / 1.1 bar',
    specsEn: 'Clean/Waste Physical Barrier • Dual Chambers • 121 °C',
    accentHex: '#1E293B',
    explodeOffset: [0, 0, 0],
  },
  auto_clean_door: {
    id: 'auto_clean_door',
    nameAr: 'باب/غطاء الأوتوكلاف النظيف بعجلة القفل ومقياس الضغط',
    nameEn: 'Clean Autoclave Interlock Door & Pressure Gauge',
    roleAr:
      'غطاء علوي محكم بقفل أمان حراري ومقبض دوّار مع مقياس ضغط تناظري لمراقبة بخار التعقيم النظيف عند 1.1 bar.',
    roleEn:
      'Interlocked top lid with locking wheel and analog pressure dial monitoring saturated clean-media steam at 1.1 bar (121 °C).',
    specsAr: 'قفل أمان ضغطي • مقياس 0–2.5 bar • مسار Clean/Media',
    specsEn: 'Pressure Interlock Lid • Analog Gauge • Clean Path',
    accentHex: '#0D9488',
    explodeOffset: [-0.14, 0.22, 0],
  },
  auto_clean_basket: {
    id: 'auto_clean_basket',
    nameAr: 'سلة الأوساط النظيفة والقوارير الزجاجية',
    nameEn: 'Clean Stainless Basket & Media Flasks',
    roleAr:
      'سلة شبكية من الفولاذ المقاوم للصدأ محمّلة بقوارير أوساط زرعية زجاجية مع أغطية مهواة جاهزة للتعقيم بالبخار النظيف.',
    roleEn:
      'Perforated stainless loading basket cradling clear borosilicate media flasks with vented autoclavable caps for clean sterilization.',
    specsAr: 'سلة فولاذ 316L • قوارير أوساط زرعية • أغطية قابلة للتعقيم',
    specsEn: '316L Wire Basket • Media Flasks • Vented Caps',
    accentHex: '#38BDF8',
    explodeOffset: [-0.14, 0.04, 0.22],
  },
  auto_waste_lid: {
    id: 'auto_waste_lid',
    nameAr: 'باب/غطاء أوتوكلاف النفايات البيولوجية وصمام الأمان',
    nameEn: 'Biohazard Chamber Lid & Safety Valve',
    roleAr:
      'غطاء ثقيل مزوّد بشريط تحذير عنبري وصمام تصريف أمان ومرشح احتجاز أبخرة لمنع إطلاق الهباء الحيوي قبل إتمام دورة القتل الحراري.',
    roleEn:
      'Heavy dark biohazard chamber lid banded with amber warning trim, pressure relief valve, and effluent vent filter preventing viable release.',
    specsAr: 'صمام أمان ضغطي • شريط Biohazard • فلتر تعقيم عادم',
    specsEn: 'Biohazard Lid • Relief Valve • Sterile Exhaust Filter',
    accentHex: '#F59E0B',
    explodeOffset: [0.14, 0.22, 0],
  },
  auto_waste_bin: {
    id: 'auto_waste_bin',
    nameAr: 'حاوية النفايات البيولوجية ومولد البخار/خزان التصريف',
    nameEn: 'Biohazard Waste Bin, Steam Generator & Drain Tank',
    roleAr:
      'حاوية احتواء داخلية مخصصة لأكياس النفايات الحيوية الملوثة متصلة بمولد البخار وخزان تكثيف/تصريف مستقل عن مسار الأوساط النظيفة.',
    roleEn:
      'Internal containment bucket for biohazard waste bags paired with a dedicated steam generator coil and isolated condensate drain tank.',
    specsAr: 'احتواء حيوي منفصل • دورة 121 °C / 30 min • تصريف مستقل',
    specsEn: 'Waste Containment Bin • Dedicated Drain • 30 min Cycle',
    accentHex: '#D97706',
    explodeOffset: [0.14, 0.04, 0.22],
  },
  auto_dual_panels: {
    id: 'auto_dual_panels',
    nameAr: 'لوحتا التحكم الرقميتان (121 °C / 1.1 bar)',
    nameEn: 'Independent Dual Control Panels',
    roleAr:
      'شاشتا تحكم مستقلتان تعرضان دورة الأوساط النظيفة (يساراً: Clean/Media) ودورة قتل النفايات البيولوجية (يميناً: Biohazard 121 °C / 30 min).',
    roleEn:
      'Two completely independent digital displays tracking clean-media sterilization (left) and biohazard decontamination (right) cycles.',
    specsAr: 'تحكم مستقل لكل غرفة • 121 °C / 1.1 bar • توثيق دورات',
    specsEn: 'Independent Dual LCDs • 121 °C / 1.1 bar • Cycle Log',
    accentHex: '#0284C7',
    explodeOffset: [0, 0.02, 0.20],
  },
};

export const cameraPreset: Instrument3DCameraPreset = {
  viewDirection: [1.72, 0.90, 3.22],
  fovDeg: 36,
  targetHeightFill: 0.62,
  usableHeightMarginFactor: 0.94,
  targetWidthFill: 0.88,
};

function createCleanPanelTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 384;
  canvas.height = 176;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#07131e';
    ctx.fillRect(0, 0, 384, 176);
    ctx.strokeStyle = '#0d9488';
    ctx.lineWidth = 4;
    ctx.strokeRect(6, 6, 372, 164);

    ctx.fillStyle = '#0d9488';
    ctx.fillRect(14, 14, 356, 30);
    ctx.fillStyle = '#f8fafc';
    ctx.font = 'bold 16px ui-monospace, monospace';
    ctx.fillText('CLEAN MEDIA AUTOCLAVE', 24, 35);

    ctx.fillStyle = '#38bdf8';
    ctx.font = 'bold 46px ui-monospace, monospace';
    ctx.fillText('121.0°C', 22, 98);
    ctx.fillStyle = '#2dd4bf';
    ctx.font = 'bold 26px ui-monospace, monospace';
    ctx.fillText('1.1 bar', 242, 96);

    ctx.fillStyle = '#34d399';
    ctx.font = 'bold 20px ui-monospace, monospace';
    ctx.fillText('● STERILIZE • 15:00', 22, 148);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

function createWastePanelTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 384;
  canvas.height = 176;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#130e05';
    ctx.fillRect(0, 0, 384, 176);
    ctx.strokeStyle = '#f59e0b';
    ctx.lineWidth = 4;
    ctx.strokeRect(6, 6, 372, 164);

    ctx.fillStyle = '#f59e0b';
    ctx.fillRect(14, 14, 356, 30);
    ctx.fillStyle = '#0f172a';
    ctx.font = 'bold 16px ui-monospace, monospace';
    ctx.fillText('BIOHAZARD WASTE • ISOLATED', 20, 35);

    ctx.fillStyle = '#fbbf24';
    ctx.font = 'bold 46px ui-monospace, monospace';
    ctx.fillText('121.0°C', 22, 98);
    ctx.fillStyle = '#fde68a';
    ctx.font = 'bold 26px ui-monospace, monospace';
    ctx.fillText('1.1 bar', 242, 96);

    ctx.fillStyle = '#f59e0b';
    ctx.font = 'bold 20px ui-monospace, monospace';
    ctx.fillText('▲ KILL CYCLE • 30:00', 22, 148);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

function createGaugeTexture(accent: string): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 128;
  canvas.height = 128;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#f8fafc';
    ctx.beginPath(); ctx.arc(64, 64, 58, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#1e293b'; ctx.lineWidth = 6;
    ctx.beginPath(); ctx.arc(64, 64, 54, 0, Math.PI * 2); ctx.stroke();
    ctx.strokeStyle = accent; ctx.lineWidth = 8;
    ctx.beginPath(); ctx.arc(64, 64, 42, Math.PI * 0.8, Math.PI * 2.1); ctx.stroke();
    ctx.strokeStyle = '#dc2626'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(64, 64); ctx.lineTo(86, 36); ctx.stroke();
    ctx.fillStyle = '#0f172a';
    ctx.beginPath(); ctx.arc(64, 64, 7, 0, Math.PI * 2); ctx.fill();
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

export function build(): Instrument3DAssembly {
  const root = new THREE.Group();
  root.name = 'generic_steam_autoclave_procedural';
  const handles: Instrument3DPartHandle[] = [];

  const cleanWhite = new THREE.MeshStandardMaterial({ color: 0xecf1f7, roughness: 0.28, metalness: 0.22 });
  const wasteCharcoal = new THREE.MeshStandardMaterial({ color: 0x263244, roughness: 0.44, metalness: 0.36 });
  const navyMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.42, metalness: 0.34 });
  const steelMat = new THREE.MeshStandardMaterial({ color: 0xdbe3ec, roughness: 0.18, metalness: 0.90 });
  const tealMat = new THREE.MeshStandardMaterial({ color: 0x0d9488, roughness: 0.28, metalness: 0.22 });
  const cyanMat = new THREE.MeshStandardMaterial({ color: 0x38bdf8, roughness: 0.26, metalness: 0.22 });
  const amberMat = new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.30, metalness: 0.20 });
  const yellowBagMat = new THREE.MeshStandardMaterial({ color: 0xfde047, roughness: 0.52, metalness: 0.04 });
  const rubberMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.90 });
  const flaskGlassMat = new THREE.MeshStandardMaterial({
    color: 0xdbeafe,
    transparent: true,
    opacity: 0.44,
    roughness: 0.08,
    depthWrite: false,
    side: THREE.DoubleSide,
  });
  const mediaMat = new THREE.MeshStandardMaterial({
    color: 0x38bdf8,
    transparent: true,
    opacity: 0.46,
    roughness: 0.12,
    depthWrite: false,
  });

  const footH = 0.040;
  const cabH = 0.52;
  const deckY = footH + cabH; // 0.560
  const leftX = -0.31;
  const rightX = 0.31;

  // 1. DUAL CHAMBER CHASSIS & CLEAN/WASTE BARRIER (FIXED)
  const chassisGroup = new THREE.Group();
  [
    [-0.50, -0.22],
    [0.50, -0.22],
    [-0.50, 0.22],
    [0.50, 0.22],
  ].forEach(([fx, fz]) => {
    const f = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.044, footH, 14), rubberMat);
    f.position.set(fx, footH / 2, fz);
    chassisGroup.add(f);
  });

  // Shared floor plinth
  const plinth = new THREE.Mesh(new THREE.BoxGeometry(1.12, 0.046, 0.52), navyMat);
  plinth.position.set(0, footH + 0.023, 0);

  // Left: Clean Media Autoclave body (white + teal)
  const cleanBody = new THREE.Mesh(new THREE.BoxGeometry(0.46, cabH - 0.04, 0.46), cleanWhite);
  cleanBody.position.set(leftX, footH + 0.04 + (cabH - 0.04) / 2, 0);
  const cleanStripe = new THREE.Mesh(new THREE.BoxGeometry(0.47, 0.026, 0.47), tealMat);
  cleanStripe.position.set(leftX, footH + 0.44, 0);
  const cleanCollar = new THREE.Mesh(new THREE.CylinderGeometry(0.165, 0.175, 0.04, 24), steelMat);
  cleanCollar.position.set(leftX, deckY + 0.015, 0);

  // Central physical isolation partition barrier wall
  const barrier = new THREE.Mesh(new THREE.BoxGeometry(0.06, cabH + 0.12, 0.50), navyMat);
  barrier.position.set(0, footH + (cabH + 0.12) / 2, 0);
  const barrierStripL = new THREE.Mesh(new THREE.BoxGeometry(0.014, cabH + 0.10, 0.508), cyanMat);
  barrierStripL.position.set(-0.026, footH + (cabH + 0.10) / 2 + 0.01, 0);
  const barrierStripR = new THREE.Mesh(new THREE.BoxGeometry(0.014, cabH + 0.10, 0.508), amberMat);
  barrierStripR.position.set(0.026, footH + (cabH + 0.10) / 2 + 0.01, 0);

  // Right: Biohazard Waste Autoclave body (dark charcoal + amber warning strip)
  const wasteBody = new THREE.Mesh(new THREE.BoxGeometry(0.46, cabH - 0.04, 0.46), wasteCharcoal);
  wasteBody.position.set(rightX, footH + 0.04 + (cabH - 0.04) / 2, 0);
  const wasteStripe = new THREE.Mesh(new THREE.BoxGeometry(0.47, 0.032, 0.47), amberMat);
  wasteStripe.position.set(rightX, footH + 0.44, 0);
  const wasteCollar = new THREE.Mesh(new THREE.CylinderGeometry(0.165, 0.175, 0.04, 24), steelMat);
  wasteCollar.position.set(rightX, deckY + 0.015, 0);

  chassisGroup.add(plinth, cleanBody, cleanStripe, cleanCollar, barrier, barrierStripL, barrierStripR, wasteBody, wasteStripe, wasteCollar);
  registerInstrumentPart(root, chassisGroup, partsMeta.auto_dual_chassis, handles);

  // 2. CLEAN AUTOCLAVE INTERLOCK DOOR & PRESSURE GAUGE (-X, +Y)
  const cleanLidGroup = new THREE.Group();
  const cLid = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, 0.048, 24), cleanWhite);
  cLid.position.set(leftX, deckY + 0.06, 0);
  const cLidTrim = new THREE.Mesh(new THREE.TorusGeometry(0.18, 0.010, 8, 24), tealMat);
  cLidTrim.rotation.x = Math.PI / 2;
  cLidTrim.position.set(leftX, deckY + 0.055, 0);
  const cWheel = new THREE.Mesh(new THREE.TorusGeometry(0.068, 0.011, 8, 18), navyMat);
  cWheel.rotation.x = Math.PI / 2;
  cWheel.position.set(leftX, deckY + 0.115, 0);
  const cStem = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.022, 0.04, 12), steelMat);
  cStem.position.set(leftX, deckY + 0.095, 0);
  // Analog pressure dial
  const cGauge = new THREE.Mesh(new THREE.CylinderGeometry(0.042, 0.042, 0.022, 18), navyMat);
  cGauge.rotation.x = Math.PI / 2;
  cGauge.position.set(leftX - 0.13, deckY + 0.11, 0.13);
  const cDial = new THREE.Mesh(new THREE.CircleGeometry(0.036, 18), new THREE.MeshBasicMaterial({ map: createGaugeTexture('#0d9488') }));
  cDial.position.set(leftX - 0.13, deckY + 0.11, 0.143);

  cleanLidGroup.add(cLid, cLidTrim, cWheel, cStem, cGauge, cDial);
  registerInstrumentPart(root, cleanLidGroup, partsMeta.auto_clean_door, handles);

  // 3. CLEAN STAINLESS BASKET & MEDIA FLASKS (-X, +Z)
  const basketGroup = new THREE.Group();
  const bRingT = new THREE.Mesh(new THREE.TorusGeometry(0.135, 0.008, 8, 22), steelMat);
  bRingT.rotation.x = Math.PI / 2;
  bRingT.position.set(leftX, deckY - 0.02, 0.0);
  const bBase = new THREE.Mesh(new THREE.CylinderGeometry(0.132, 0.132, 0.014, 22), steelMat);
  bBase.position.set(leftX, deckY - 0.18, 0.0);
  // 2 clear media flasks seated inside basket
  [-0.055, 0.055].forEach((ox) => {
    const body = new THREE.Mesh(new THREE.CylinderGeometry(0.044, 0.046, 0.12, 16), flaskGlassMat);
    body.position.set(leftX + ox, deckY - 0.11, 0);
    const liq = new THREE.Mesh(new THREE.CylinderGeometry(0.038, 0.040, 0.072, 14), mediaMat);
    liq.position.set(leftX + ox, deckY - 0.13, 0);
    const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.020, 0.024, 0.035, 12), flaskGlassMat);
    neck.position.set(leftX + ox, deckY - 0.035, 0);
    const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.023, 0.023, 0.022, 12), tealMat);
    cap.position.set(leftX + ox, deckY - 0.012, 0);
    basketGroup.add(body, liq, neck, cap);
  });
  basketGroup.add(bRingT, bBase);
  registerInstrumentPart(root, basketGroup, partsMeta.auto_clean_basket, handles);

  // 4. BIOHAZARD CHAMBER LID & SAFETY VALVE (+X, +Y)
  const wasteLidGroup = new THREE.Group();
  const wLid = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, 0.050, 24), navyMat);
  wLid.position.set(rightX, deckY + 0.06, 0);
  const wLidTrim = new THREE.Mesh(new THREE.TorusGeometry(0.18, 0.011, 8, 24), amberMat);
  wLidTrim.rotation.x = Math.PI / 2;
  wLidTrim.position.set(rightX, deckY + 0.055, 0);
  const wWheel = new THREE.Mesh(new THREE.TorusGeometry(0.068, 0.011, 8, 18), amberMat);
  wWheel.rotation.x = Math.PI / 2;
  wWheel.position.set(rightX, deckY + 0.115, 0);
  const wStem = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.022, 0.04, 12), steelMat);
  wStem.position.set(rightX, deckY + 0.095, 0);
  // Safety relief valve + exhaust vapor filter
  const relief = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.065, 12), amberMat);
  relief.position.set(rightX + 0.13, deckY + 0.115, 0.08);
  const ventGauge = new THREE.Mesh(new THREE.CylinderGeometry(0.040, 0.040, 0.022, 18), navyMat);
  ventGauge.rotation.x = Math.PI / 2;
  ventGauge.position.set(rightX + 0.12, deckY + 0.11, 0.13);
  const wDial = new THREE.Mesh(new THREE.CircleGeometry(0.034, 18), new THREE.MeshBasicMaterial({ map: createGaugeTexture('#f59e0b') }));
  wDial.position.set(rightX + 0.12, deckY + 0.11, 0.143);

  wasteLidGroup.add(wLid, wLidTrim, wWheel, wStem, relief, ventGauge, wDial);
  registerInstrumentPart(root, wasteLidGroup, partsMeta.auto_waste_lid, handles);

  // 5. BIOHAZARD WASTE BIN, STEAM GENERATOR & DRAIN TANK (+X, +Z)
  const wasteBinGroup = new THREE.Group();
  const binDrum = new THREE.Mesh(new THREE.CylinderGeometry(0.125, 0.115, 0.19, 20), steelMat);
  binDrum.position.set(rightX, deckY - 0.10, 0);
  const bioBag = new THREE.Mesh(new THREE.CylinderGeometry(0.112, 0.105, 0.18, 18), yellowBagMat);
  bioBag.position.set(rightX, deckY - 0.06, 0);
  const bagTie = new THREE.Mesh(new THREE.TorusGeometry(0.092, 0.012, 8, 18), amberMat);
  bagTie.rotation.x = Math.PI / 2;
  bagTie.position.set(rightX, deckY + 0.01, 0);
  // Dedicated rear drain tank cylinder
  const drainTank = new THREE.Mesh(new THREE.CylinderGeometry(0.056, 0.056, 0.18, 14), navyMat);
  drainTank.position.set(rightX + 0.14, footH + 0.15, -0.18);

  wasteBinGroup.add(binDrum, bioBag, bagTie, drainTank);
  registerInstrumentPart(root, wasteBinGroup, partsMeta.auto_waste_bin, handles);

  // 6. INDEPENDENT DUAL CONTROL PANELS (+Z)
  const uiGroup = new THREE.Group();
  const cleanScr = new THREE.Group();
  cleanScr.position.set(leftX, footH + 0.30, 0.244);
  cleanScr.rotation.x = -0.18;
  const cBezel = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.145, 0.024), navyMat);
  const cLcd = new THREE.Mesh(new THREE.PlaneGeometry(0.28, 0.118), new THREE.MeshBasicMaterial({ map: createCleanPanelTexture() }));
  cLcd.position.set(0, 0, 0.014);
  cleanScr.add(cBezel, cLcd);

  const wasteScr = new THREE.Group();
  wasteScr.position.set(rightX, footH + 0.30, 0.244);
  wasteScr.rotation.x = -0.18;
  const wBezel = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.145, 0.024), navyMat);
  const wLcd = new THREE.Mesh(new THREE.PlaneGeometry(0.28, 0.118), new THREE.MeshBasicMaterial({ map: createWastePanelTexture() }));
  wLcd.position.set(0, 0, 0.014);
  wasteScr.add(wBezel, wLcd);

  uiGroup.add(cleanScr, wasteScr);
  registerInstrumentPart(root, uiGroup, partsMeta.auto_dual_panels, handles);

  root.updateMatrixWorld(true);
  const boundingBox = new THREE.Box3().setFromObject(root);
  const triangleCount = countObjectTriangles(root);

  return { root, parts: handles, source: 'procedural', triangleCount, boundingBox };
}
