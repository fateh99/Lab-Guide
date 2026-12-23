import * as THREE from 'three';
import type {
  Instrument3DAssembly,
  Instrument3DCameraPreset,
  Instrument3DPartHandle,
  Instrument3DPartMetadata,
} from '../../types/instrument3DModel';
import { countObjectTriangles, registerInstrumentPart } from '../instrument3DGlbLoader';

export const partsMeta: Record<string, Instrument3DPartMetadata> = {
  mp_main_housing: {
    id: 'mp_main_housing',
    nameAr: 'الهيكل الرئيسي ووحدة التهوية الخلفية',
    nameEn: 'Main Housing & Rapid-Cool Fan',
    roleAr:
      'هيكل مكتبي مائل يحوي مزود الطاقة ومروحة التبريد السريع الخلفية لتسريع خفض حرارة كتلة التسخين بين القياسات المتتالية، مع فتحة لحفظ الأنابيب الاحتياطية.',
    roleEn:
      'Sloped benchtop housing integrating power electronics, a rear rapid-cooling fan grille for fast turnaround, and a side spare-capillary slot.',
    specsAr: 'تبريد هوائي سريع • فتحة أنابيب احتياطية • قواعد مطاطية',
    specsEn: 'Rapid-Cool Rear Fan • Capillary Storage Slot • Rubber Feet',
    accentHex: '#1E293B',
    explodeOffset: [0, 0, 0],
  },
  mp_observation_lens: {
    id: 'mp_observation_lens',
    nameAr: 'نافذة المعاينة المكبّرة وحامل العدسة الأمامي',
    nameEn: 'Magnifying Observation Lens & Front Bezel',
    roleAr:
      'عدسة بصرية مكبّرة أمامية مثبتة داخل إطار كحلي تتيح فحصاً واضحاً ومباشراً لتغير حالة المسحوق داخل الأنابيب الشعرية الثلاثة.',
    roleEn:
      'Front optical magnifying lens assembly enabling crisp visual inspection of powder phase transitions inside all three capillaries.',
    specsAr: 'تكبير بصري مباشر • عدسة زجاجية شفافة • إطار حماية أمامي',
    specsEn: 'Optical Magnifier • Clear Glass Lens • Shielded Bezel',
    accentHex: '#38BDF8',
    explodeOffset: [0, 0.02, 0.24],
  },
  mp_heating_block: {
    id: 'mp_heating_block',
    nameAr: 'كتلة التسخين المعدنية المبرمجة ووحدة الإضاءة الخلفية',
    nameEn: 'Programmable Heating Block & Backlight Array',
    roleAr:
      'كتلة ألمنيوم/نحاس مبرمجة بدقة (0.1–20 °C/min) حتى 400 °C مع لوح إضاءة خلفية LED أبيض متجانس لإظهار نفاذية الضوء بوضوح.',
    roleEn:
      'Precision-machined programmable heating block (up to 400 °C) backed by an even white LED backlight plate for sharp transmittance contrast.',
    specsAr: 'حتى 400 °C • تسخين خطي 0.1–20 °C/min • إضاءة خلفية LED',
    specsEn: 'Up to 400 °C • 0.1–20 °C/min Ramp • White LED Backlight',
    accentHex: '#F59E0B',
    explodeOffset: [0, 0.20, 0],
  },
  mp_capillaries: {
    id: 'mp_capillaries',
    nameAr: 'الأنابيب الشعرية الزجاجية الثلاثة وحاملها',
    nameEn: '3 Glass Melting Capillaries & Holder Slot',
    roleAr:
      'ثلاثة أنابيب شعرية رفيعة من زجاج بوروسيليكات تحوي عينات مسحوق بيضاء مرصوصة بانتظام لإجراء فحص متزامن وتأكيد التكرارية وفق USP <741>.',
    roleEn:
      'Three slender borosilicate melting capillaries packed with crisp white powder samples for simultaneous triplicate testing under USP <741>.',
    specsAr: '3 عينات متزامنة • أنابيب قياسية مغلقة القاع • USP <741>',
    specsEn: 'Triplicate Run • Sealed Glass Capillaries • USP <741>',
    accentHex: '#0D9488',
    explodeOffset: [-0.20, 0.08, 0.20],
  },
  mp_optical_sensor: {
    id: 'mp_optical_sensor',
    nameAr: 'حساس الكشف البصري CCD/فوتوديود ونقطة الانصهار',
    nameEn: 'Optical Transmittance Camera/Sensor',
    roleAr:
      'كاميرا CCD أو حساس فوتوديود دقيق يرصد تزايد نفاذية الضوء أثناء تحول المسحوق المعتم إلى سائل شفاف لتسجيل بداية ونهاية الانصهار آلياً.',
    roleEn:
      'CCD/photodiode array capturing optical transmittance rise as opaque powder liquefies, automatically logging onset and clear-point temperatures.',
    specsAr: 'التقاط آلي • منحنى نفاذية الضوء • دقة ±0.1 °C',
    specsEn: 'CCD/Photodiode Array • Auto Transmittance • ±0.1 °C',
    accentHex: '#06B6D4',
    explodeOffset: [0.22, 0.16, 0.04],
  },
  mp_touchscreen: {
    id: 'mp_touchscreen',
    nameAr: 'شاشة التحكم ومنحنى التسخين',
    nameEn: '°C Ramp Touchscreen',
    roleAr:
      'شاشة لمس رقمية تعرض منحنى التسخين المباشر (درجة الحرارة مقابل النفاذية) وقيمة نقطة الانصهار النهائية بوحدة °C.',
    roleEn:
      'Color touchscreen plotting the live heating ramp and transmittance curve alongside measured onset/clear melting point (°C).',
    specsAr: 'منحنى تسخين مباشر • قراءة Onset / Clear • توثيق 21 CFR',
    specsEn: 'Live °C Ramp Curve • Onset/Clear Point • Digital Log',
    accentHex: '#0284C7',
    explodeOffset: [0.16, 0.02, 0.22],
  },
};

export const cameraPreset: Instrument3DCameraPreset = {
  viewDirection: [1.80, 0.92, 3.05],
  fovDeg: 36,
  targetHeightFill: 0.63,
  usableHeightMarginFactor: 0.94,
  targetWidthFill: 0.86,
};

function createMeltingPointScreenTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 280;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#07131e';
    ctx.fillRect(0, 0, 512, 280);

    ctx.strokeStyle = '#0d9488';
    ctx.lineWidth = 5;
    ctx.strokeRect(8, 8, 496, 264);

    ctx.fillStyle = '#0d9488';
    ctx.fillRect(18, 18, 476, 34);
    ctx.fillStyle = '#f8fafc';
    ctx.font = 'bold 17px ui-monospace, monospace';
    ctx.fillText('MELTING POINT  •  USP <741>  •  3 CH', 28, 41);

    ctx.fillStyle = '#fbbf24';
    ctx.font = 'bold 54px ui-monospace, monospace';
    ctx.fillText('135.4°C', 28, 110);
    ctx.fillStyle = '#38bdf8';
    ctx.font = 'bold 20px ui-monospace, monospace';
    ctx.fillText('RAMP: 1.0 °C/min', 292, 92);
    ctx.fillStyle = '#34d399';
    ctx.fillText('● CLEAR POINT', 292, 116);

    // Transmittance curve box
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(28, 134, 456, 108);
    ctx.strokeStyle = '#334155';
    ctx.lineWidth = 2;
    ctx.strokeRect(28, 134, 456, 108);

    // Grid lines
    ctx.strokeStyle = '#1e293b';
    ctx.lineWidth = 1;
    for (let x = 88; x < 480; x += 60) {
      ctx.beginPath(); ctx.moveTo(x, 134); ctx.lineTo(x, 242); ctx.stroke();
    }
    for (let y = 160; y < 240; y += 26) {
      ctx.beginPath(); ctx.moveTo(28, y); ctx.lineTo(484, y); ctx.stroke();
    }

    // Heating ramp & melt transition sigmoid curve
    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(36, 224);
    ctx.lineTo(220, 222);
    ctx.bezierCurveTo(260, 220, 278, 154, 336, 150);
    ctx.lineTo(476, 148);
    ctx.stroke();

    // Amber onset marker line
    ctx.strokeStyle = '#f59e0b';
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(276, 136); ctx.lineTo(276, 240); ctx.stroke();

    ctx.fillStyle = '#94a3b8';
    ctx.font = 'bold 14px ui-monospace, monospace';
    ctx.fillText('130°C', 32, 260);
    ctx.fillText('ONSET 134.8°C', 190, 260);
    ctx.fillText('140°C', 432, 260);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  return tex;
}

export function build(): Instrument3DAssembly {
  const root = new THREE.Group();
  root.name = 'generic_melting_point_procedural';
  const handles: Instrument3DPartHandle[] = [];

  const bodyWhite = new THREE.MeshStandardMaterial({ color: 0xeaf0f6, roughness: 0.28, metalness: 0.22 });
  const navyMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.42, metalness: 0.34 });
  const slateMat = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.46, metalness: 0.40 });
  const steelMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.18, metalness: 0.90 });
  const tealMat = new THREE.MeshStandardMaterial({ color: 0x0d9488, roughness: 0.28, metalness: 0.22 });
  const cyanMat = new THREE.MeshStandardMaterial({ color: 0x06b6d4, roughness: 0.26, metalness: 0.22 });
  const amberMat = new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.30, metalness: 0.24 });
  const powderMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.85, metalness: 0.02 });
  const rubberMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.90 });

  // Soft white emissive backlight (subtle, NO Bloom)
  const backlightMat = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    emissive: 0xe0f2fe,
    emissiveIntensity: 0.65,
    roughness: 0.25,
  });

  const lensGlassMat = new THREE.MeshStandardMaterial({
    color: 0xdbeafe,
    transparent: true,
    opacity: 0.36,
    roughness: 0.06,
    depthWrite: false,
    side: THREE.DoubleSide,
  });
  const capGlassMat = new THREE.MeshStandardMaterial({
    color: 0xf0f9ff,
    transparent: true,
    opacity: 0.56,
    roughness: 0.08,
    depthWrite: false,
  });

  const footH = 0.036;

  // 1. MAIN HOUSING & RAPID-COOL FAN (FIXED)
  const baseGroup = new THREE.Group();
  [
    [-0.31, -0.22],
    [0.31, -0.22],
    [-0.31, 0.22],
    [0.31, 0.22],
  ].forEach(([fx, fz]) => {
    const pad = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.044, footH, 14), rubberMat);
    pad.position.set(fx, footH / 2, fz);
    baseGroup.add(pad);
  });

  const lowerBase = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.14, 0.56), navyMat);
  lowerBase.position.set(0, footH + 0.07, 0);
  const accentBand = new THREE.Mesh(new THREE.BoxGeometry(0.77, 0.018, 0.57), tealMat);
  accentBand.position.set(0, footH + 0.142, 0);

  // Main upper sloped bench housing
  const rearTower = new THREE.Mesh(new THREE.BoxGeometry(0.74, 0.34, 0.32), bodyWhite);
  rearTower.position.set(0, footH + 0.31, -0.10);
  const frontDeck = new THREE.Mesh(new THREE.BoxGeometry(0.74, 0.11, 0.24), bodyWhite);
  frontDeck.position.set(0, footH + 0.195, 0.15);

  // Rapid-cool fan grille on rear panel
  const fanHousing = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.026, 20), slateMat);
  fanHousing.rotation.x = Math.PI / 2;
  fanHousing.position.set(-0.14, footH + 0.31, -0.268);
  const fanHub = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.032, 0.034, 14), amberMat);
  fanHub.rotation.x = Math.PI / 2;
  fanHub.position.set(-0.14, footH + 0.31, -0.270);

  // Side spare-capillary storage slot
  const slotBlock = new THREE.Mesh(new THREE.BoxGeometry(0.055, 0.13, 0.14), navyMat);
  slotBlock.position.set(-0.375, footH + 0.22, 0.02);
  [-0.032, 0.0, 0.032].forEach((sz) => {
    const hole = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, 0.04, 8), tealMat);
    hole.position.set(-0.375, footH + 0.295, 0.02 + sz);
    baseGroup.add(hole);
  });

  baseGroup.add(lowerBase, accentBand, rearTower, frontDeck, fanHousing, fanHub, slotBlock);
  registerInstrumentPart(root, baseGroup, partsMeta.mp_main_housing, handles);

  // 2. MAGNIFYING OBSERVATION LENS & FRONT BEZEL (+Z)
  const lensGroup = new THREE.Group();
  const winX = -0.15;
  const winY = footH + 0.31;
  const bezelFrame = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.24, 0.052), navyMat);
  bezelFrame.position.set(winX, winY, 0.095);
  const lensRim = new THREE.Mesh(new THREE.TorusGeometry(0.088, 0.015, 10, 24), steelMat);
  lensRim.position.set(winX, winY, 0.125);
  const lensGlass = new THREE.Mesh(new THREE.CylinderGeometry(0.086, 0.086, 0.018, 24), lensGlassMat);
  lensGlass.rotation.x = Math.PI / 2;
  lensGlass.position.set(winX, winY, 0.124);
  const lensAccent = new THREE.Mesh(new THREE.BoxGeometry(0.288, 0.016, 0.058), amberMat);
  lensAccent.position.set(winX, winY - 0.12, 0.095);

  lensGroup.add(bezelFrame, lensRim, lensGlass, lensAccent);
  registerInstrumentPart(root, lensGroup, partsMeta.mp_observation_lens, handles);

  // 3. PROGRAMMABLE HEATING BLOCK & BACKLIGHT ARRAY (+Y)
  const heatGroup = new THREE.Group();
  const blockMain = new THREE.Mesh(new THREE.BoxGeometry(0.23, 0.19, 0.11), steelMat);
  blockMain.position.set(winX, winY - 0.01, -0.02);
  const heaterBand = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.030, 0.118), amberMat);
  heaterBand.position.set(winX, winY - 0.09, -0.02);
  // Soft white LED backlight panel behind capillaries
  const backlight = new THREE.Mesh(new THREE.PlaneGeometry(0.18, 0.14), backlightMat);
  backlight.position.set(winX, winY + 0.005, 0.038);
  // Upper capillary insertion collar
  const topGuide = new THREE.Mesh(new THREE.BoxGeometry(0.23, 0.024, 0.11), slateMat);
  topGuide.position.set(winX, footH + 0.485, -0.02);

  heatGroup.add(blockMain, heaterBand, backlight, topGuide);
  registerInstrumentPart(root, heatGroup, partsMeta.mp_heating_block, handles);

  // 4. 3 GLASS MELTING CAPILLARIES & HOLDER SLOT (-X, +Z)
  const capGroup = new THREE.Group();
  const capXs = [winX - 0.048, winX, winX + 0.048];
  capXs.forEach((cx) => {
    const tube = new THREE.Mesh(new THREE.CylinderGeometry(0.009, 0.009, 0.30, 12), capGlassMat);
    tube.position.set(cx, winY + 0.10, 0.056);
    const powder = new THREE.Mesh(new THREE.CylinderGeometry(0.006, 0.006, 0.056, 10), powderMat);
    powder.position.set(cx, winY - 0.018, 0.056);
    const topCap = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.022, 10), tealMat);
    topCap.position.set(cx, winY + 0.258, 0.056);
    capGroup.add(tube, powder, topCap);
  });
  const holderClip = new THREE.Mesh(new THREE.BoxGeometry(0.15, 0.018, 0.036), navyMat);
  holderClip.position.set(winX, winY + 0.20, 0.056);
  capGroup.add(holderClip);
  registerInstrumentPart(root, capGroup, partsMeta.mp_capillaries, handles);

  // 5. OPTICAL TRANSMITTANCE CAMERA/SENSOR (+X, +Y)
  const sensorGroup = new THREE.Group();
  const camBody = new THREE.Mesh(new THREE.BoxGeometry(0.10, 0.10, 0.14), navyMat);
  camBody.position.set(winX + 0.20, winY + 0.06, 0.02);
  const camLens = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.028, 0.055, 14), steelMat);
  camLens.rotation.z = Math.PI / 2;
  camLens.position.set(winX + 0.135, winY + 0.06, 0.04);
  const diodeRing = new THREE.Mesh(new THREE.TorusGeometry(0.024, 0.005, 8, 16), cyanMat);
  diodeRing.rotation.y = Math.PI / 2;
  diodeRing.position.set(winX + 0.108, winY + 0.06, 0.04);
  const cableBridge = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.018, 0.03), tealMat);
  cableBridge.position.set(winX + 0.22, winY + 0.118, -0.02);

  sensorGroup.add(camBody, camLens, diodeRing, cableBridge);
  registerInstrumentPart(root, sensorGroup, partsMeta.mp_optical_sensor, handles);

  // 6. °C RAMP TOUCHSCREEN (+X, +Z)
  const uiGroup = new THREE.Group();
  const scrPivot = new THREE.Group();
  scrPivot.position.set(0.175, footH + 0.30, 0.085);
  scrPivot.rotation.x = -0.34;
  const bezel = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.20, 0.030), navyMat);
  const trim = new THREE.Mesh(new THREE.BoxGeometry(0.328, 0.014, 0.036), tealMat);
  trim.position.set(0, -0.10, 0);
  const lcd = new THREE.Mesh(
    new THREE.PlaneGeometry(0.28, 0.158),
    new THREE.MeshBasicMaterial({ map: createMeltingPointScreenTexture() })
  );
  lcd.position.set(0, 0.004, 0.017);
  scrPivot.add(bezel, trim, lcd);
  uiGroup.add(scrPivot);
  registerInstrumentPart(root, uiGroup, partsMeta.mp_touchscreen, handles);

  root.updateMatrixWorld(true);
  const boundingBox = new THREE.Box3().setFromObject(root);
  const triangleCount = countObjectTriangles(root);

  return { root, parts: handles, source: 'procedural', triangleCount, boundingBox };
}
