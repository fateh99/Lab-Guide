import * as THREE from 'three';
import type {
  Instrument3DAssembly,
  Instrument3DCameraPreset,
  Instrument3DPartHandle,
  Instrument3DPartMetadata,
} from '../../types/instrument3DModel';
import { countObjectTriangles, registerInstrumentPart } from '../instrument3DGlbLoader';

export const partsMeta: Record<string, Instrument3DPartMetadata> = {
  cod_dual_base: {
    id: 'cod_dual_base',
    nameAr: 'القاعدة الموحدة ومبيت كتلة الهضم الحراري',
    nameEn: 'Dual Base & Reactor Heating Block Housing',
    roleAr:
      'يجمع كتلة الهضم الحراري المصنوعة من الألمنيوم المعزول يساراً ومنصة مقياس الضوء يميناً ضمن محطة تحليل COD متكاملة للمياه ومياه الصرف.',
    roleEn:
      'Unites the insulated aluminum thermal digestion block on the left with the optical photometer deck on the right for complete COD testing.',
    specsAr: 'معيار ISO 15705 / EPA 410.4 • تسخين 150 °C • محطة ثنائية',
    specsEn: 'ISO 15705 / EPA 410.4 • 150 °C Block • Dual Benchtop Suite',
    accentHex: '#1E293B',
    explodeOffset: [0, 0, 0],
  },
  cod_reactor_shield: {
    id: 'cod_reactor_shield',
    nameAr: 'غطاء الأمان الشفاف لمفاعل الهضم',
    nameEn: 'Transparent Reactor Safety Shield',
    roleAr:
      'يحمي المستخدم من أي تناثر أو تسرب حراري من قوارير الكرومات الساخنة عند 150 °C مع السماح بالمراقبة البصرية المباشرة طوال الهضم.',
    roleEn:
      'Protects operators against accidental vial splash or thermal contact at 150 °C while keeping all reagent vials clearly visible.',
    specsAr: 'بولي كربونات مقاوم للحرارة • غطاء مفصلي شفاف',
    specsEn: 'Heat-Resistant Polycarbonate • Hinged Splash Guard',
    accentHex: '#38BDF8',
    explodeOffset: [-0.32, 0.44, 0.04],
  },
  cod_digestion_vials: {
    id: 'cod_digestion_vials',
    nameAr: 'قوارير الهضم الزجاجية بكاشف ثنائي الكرومات',
    nameEn: 'COD Digestion Vials with Dichromate Reagent',
    roleAr:
      'قوارير بوروسيليكات محكمة الغلق بقطر 16 مم تحوي حمض الكبريتيك وثنائي الكرومات المؤكسد للمواد العضوية داخل عينة المياه.',
    roleEn:
      'Screw-cap 16 mm borosilicate vials pre-dosed with acidic potassium dichromate oxidizing organic load inside water samples.',
    specsAr: '9 قوارير 16 مم • كاشف ثنائي الكرومات • أغطية PTFE',
    specsEn: '9 × 16 mm Vials • Dichromate Reagent • PTFE-Lined Caps',
    accentHex: '#F59E0B',
    explodeOffset: [-0.30, 0.14, 0.46],
  },
  cod_photometer_cover: {
    id: 'cod_photometer_cover',
    nameAr: 'غطاء حجب الضوء لحجرة مقياس الضوء',
    nameEn: 'Photometer Light-Shield Cover',
    roleAr:
      'يحجب الإضاءة المحيطة تماماً داخل بئر الفوتوميتر لضمان دقة امتصاص الضوء عند قياس تغير اللون من البرتقالي إلى الأخضر عند 605 nm.',
    roleEn:
      'Blocks ambient room light from entering the optical vial well to ensure accurate absorbance quantification at 420 / 605 nm.',
    specsAr: 'إغلاق ضوئي كامل • غطاء مفصلي مدمج • مقاوم للانسكاب',
    specsEn: 'Ambient Light Lock • Integrated Hinged Lid • IP67 Bay',
    accentHex: '#0D9488',
    explodeOffset: [0.32, 0.44, 0.04],
  },
  cod_filter_optics: {
    id: 'cod_filter_optics',
    nameAr: 'الوحدة البصرية (LED وحامل القارورة وكاشف السيليكون)',
    nameEn: 'LED Filter Optics, Vial Holder & Detector',
    roleAr:
      'تمرّر حزمة ضوء أحادية الطول الموجي (420/605 nm) عبر قارورة العينة نحو كاشف سيليكون حساس لحساب تركيز COD بوحدة mg/L.',
    roleEn:
      'Directs narrowband LED light (420 / 605 nm) through the digested sample vial onto a silicon photodiode calculating COD in mg/L.',
    specsAr: 'مرشحات LED 420/605 nm • حامل قارورة 16 مم • كاشف سيليكون',
    specsEn: '420/605 nm LEDs • 16 mm Cell Holder • Silicon Photodiode',
    accentHex: '#14B8A6',
    explodeOffset: [0.32, 0.14, 0.46],
  },
  cod_dual_panels: {
    id: 'cod_dual_panels',
    nameAr: 'لوحتا التحكم والشاشات الرقمية للمفاعل والفوتوميتر',
    nameEn: 'Dual Digital Control Panels',
    roleAr:
      'تعرض لوحة اليسار حرارة ومؤقت الهضم (150 °C / 120 min) وتعرض لوحة اليمين قراءة تركيز COD المباشرة بوحدة mg/L.',
    roleEn:
      'Left panel regulates digestion setpoint (150 °C / 120 min) while right panel displays photometric COD concentration in mg/L.',
    specsAr: 'شاشتان رقميتان متزامنتان • قراءة COD mg/L • أزرار محكمة',
    specsEn: 'Dual LCD Panels • 150 °C Timer + mg/L COD Readout',
    accentHex: '#0284C7',
    explodeOffset: [0, 0.04, 0.56],
  },
};

export const cameraPreset: Instrument3DCameraPreset = {
  viewDirection: [1.55, 1.15, 3.05],
  fovDeg: 36,
  targetHeightFill: 0.66,
  usableHeightMarginFactor: 0.94,
  targetWidthFill: 0.88,
};

function createMiniLcd(title: string, bigValue: string, sub: string, accent: string): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 128;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#07131e';
    ctx.fillRect(0, 0, 256, 128);
    ctx.strokeStyle = accent;
    ctx.lineWidth = 4;
    ctx.strokeRect(4, 4, 248, 120);
    ctx.fillStyle = '#94a3b8';
    ctx.font = 'bold 16px ui-monospace, monospace';
    ctx.fillText(title, 16, 30);
    ctx.fillStyle = '#f8fafc';
    ctx.font = 'bold 34px ui-monospace, monospace';
    ctx.fillText(bigValue, 16, 78);
    ctx.fillStyle = accent;
    ctx.font = '600 15px ui-monospace, monospace';
    ctx.fillText(sub, 16, 108);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  return tex;
}

export function build(): Instrument3DAssembly {
  const root = new THREE.Group();
  root.name = 'generic_cod_reactor_photometer_procedural';
  const handles: Instrument3DPartHandle[] = [];

  const bodyMat = new THREE.MeshStandardMaterial({ color: 0xe6edf4, roughness: 0.36, metalness: 0.14 });
  const navyMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.44, metalness: 0.3 });
  const slateMat = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.48, metalness: 0.36 });
  const steelMat = new THREE.MeshStandardMaterial({ color: 0xd4dde8, roughness: 0.2, metalness: 0.88 });
  const tealMat = new THREE.MeshStandardMaterial({ color: 0x0d9488, roughness: 0.3, metalness: 0.24 });
  const amberMat = new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.32, metalness: 0.22 });
  const rubberMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.92 });
  const glassMat = new THREE.MeshStandardMaterial({
    color: 0xdbeafe,
    transparent: true,
    opacity: 0.32,
    roughness: 0.08,
    depthWrite: false,
    side: THREE.DoubleSide,
  });
  const dichromateMat = new THREE.MeshStandardMaterial({
    color: 0xf59e0b,
    transparent: true,
    opacity: 0.65,
    roughness: 0.14,
  });

  const footH = 0.04;

  // 1. DUAL BASE & REACTOR HEATING BLOCK (FIXED)
  const base = new THREE.Group();
  const basePlate = new THREE.Mesh(new THREE.BoxGeometry(1.66, 0.08, 0.84), navyMat);
  basePlate.position.set(0, footH + 0.04, 0);
  [
    [-0.72, -0.34],
    [0.72, -0.34],
    [-0.72, 0.34],
    [0.72, 0.34],
  ].forEach(([fx, fz]) => {
    const f = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.058, footH, 12), rubberMat);
    f.position.set(fx, footH / 2, fz);
    base.add(f);
  });

  // Left: COD Digestion Reactor Housing
  const reactorBody = new THREE.Mesh(new THREE.BoxGeometry(0.72, 0.42, 0.72), bodyMat);
  reactorBody.position.set(-0.42, footH + 0.29, -0.02);
  const heatBlock = new THREE.Mesh(new THREE.BoxGeometry(0.60, 0.10, 0.48), slateMat);
  heatBlock.position.set(-0.42, footH + 0.52, -0.06);
  const rTrim = new THREE.Mesh(new THREE.BoxGeometry(0.74, 0.032, 0.74), amberMat);
  rTrim.position.set(-0.42, footH + 0.48, -0.02);

  // Right: Multi-Parameter Photometer Housing
  const photoBody = new THREE.Mesh(new THREE.BoxGeometry(0.70, 0.34, 0.72), bodyMat);
  photoBody.position.set(0.42, footH + 0.25, -0.02);
  const pTrim = new THREE.Mesh(new THREE.BoxGeometry(0.72, 0.032, 0.74), tealMat);
  pTrim.position.set(0.42, footH + 0.42, -0.02);
  const cellWell = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.12, 0.08, 18), rubberMat);
  cellWell.position.set(0.42, footH + 0.44, -0.10);

  base.add(reactorBody, heatBlock, rTrim, photoBody, pTrim, cellWell);
  registerInstrumentPart(root, base, partsMeta.cod_dual_base, handles);

  // 2. TRANSPARENT REACTOR SAFETY SHIELD (-X, +Y)
  const shieldGroup = new THREE.Group();
  const shield = new THREE.Mesh(new THREE.BoxGeometry(0.66, 0.34, 0.54), glassMat);
  shield.position.set(-0.42, footH + 0.72, -0.06);
  const shieldRim = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.028, 0.56), amberMat);
  shieldRim.position.set(-0.42, footH + 0.89, -0.06);
  shieldGroup.add(shield, shieldRim);
  registerInstrumentPart(root, shieldGroup, partsMeta.cod_reactor_shield, handles);

  // 3. 9 COD DIGESTION VIALS WITH DICHROMATE REAGENT (-X, +Z)
  const vialsGroup = new THREE.Group();
  const vGeo = new THREE.CylinderGeometry(0.042, 0.042, 0.28, 12);
  const lGeo = new THREE.CylinderGeometry(0.036, 0.036, 0.14, 10);
  const cGeo = new THREE.CylinderGeometry(0.046, 0.046, 0.042, 12);
  for (let r = 0; r < 3; r++) {
    for (let c = 0; c < 3; c++) {
      const vx = -0.58 + c * 0.16;
      const vz = -0.20 + r * 0.14;
      const vial = new THREE.Mesh(vGeo, glassMat);
      vial.position.set(vx, footH + 0.64, vz);
      const liq = new THREE.Mesh(lGeo, dichromateMat);
      liq.position.set(vx, footH + 0.58, vz);
      const cap = new THREE.Mesh(cGeo, r === 1 ? tealMat : navyMat);
      cap.position.set(vx, footH + 0.79, vz);
      vialsGroup.add(vial, liq, cap);
    }
  }
  registerInstrumentPart(root, vialsGroup, partsMeta.cod_digestion_vials, handles);

  // 4. PHOTOMETER LIGHT-SHIELD COVER (+X, +Y)
  const coverGroup = new THREE.Group();
  const pCover = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.15, 0.10, 20), navyMat);
  pCover.position.set(0.42, footH + 0.52, -0.10);
  const pRing = new THREE.Mesh(new THREE.TorusGeometry(0.14, 0.012, 8, 22), tealMat);
  pRing.rotation.x = Math.PI / 2;
  pRing.position.set(0.42, footH + 0.57, -0.10);
  coverGroup.add(pCover, pRing);
  registerInstrumentPart(root, coverGroup, partsMeta.cod_photometer_cover, handles);

  // 5. LED FILTER OPTICS, VIAL HOLDER & SILICON DETECTOR (+X, +Z)
  const optGroup = new THREE.Group();
  const holder = new THREE.Mesh(new THREE.CylinderGeometry(0.068, 0.072, 0.18, 16), slateMat);
  holder.position.set(0.42, footH + 0.42, -0.10);
  const ledCan = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.036, 0.10, 12), amberMat);
  ledCan.rotation.z = Math.PI / 2;
  ledCan.position.set(0.28, footH + 0.42, -0.10);
  const detCan = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.036, 0.10, 12), tealMat);
  detCan.rotation.z = Math.PI / 2;
  detCan.position.set(0.56, footH + 0.42, -0.10);
  const sampleVial = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.24, 12), glassMat);
  sampleVial.position.set(0.42, footH + 0.52, -0.10);
  const sampleFill = new THREE.Mesh(
    new THREE.CylinderGeometry(0.034, 0.034, 0.12, 10),
    new THREE.MeshStandardMaterial({ color: 0x10b981, transparent: true, opacity: 0.6, roughness: 0.16 })
  );
  sampleFill.position.set(0.42, footH + 0.46, -0.10);
  optGroup.add(holder, ledCan, detCan, sampleVial, sampleFill);
  registerInstrumentPart(root, optGroup, partsMeta.cod_filter_optics, handles);

  // 6. DUAL DIGITAL CONTROL PANELS (+Z)
  const panelsGroup = new THREE.Group();
  // Left reactor display
  const rPivot = new THREE.Group();
  rPivot.position.set(-0.42, footH + 0.28, 0.36);
  rPivot.rotation.x = -0.34;
  const rFrame = new THREE.Mesh(new THREE.BoxGeometry(0.60, 0.26, 0.045), navyMat);
  const rScr = new THREE.Mesh(
    new THREE.PlaneGeometry(0.48, 0.20),
    new THREE.MeshBasicMaterial({ map: createMiniLcd('COD REACTOR', '150 °C', 'TIME: 120 min', '#f59e0b') })
  );
  rScr.position.set(0, 0, 0.025);
  rPivot.add(rFrame, rScr);

  // Right photometer display
  const pPivot = new THREE.Group();
  pPivot.position.set(0.42, footH + 0.24, 0.36);
  pPivot.rotation.x = -0.38;
  const pFrame = new THREE.Mesh(new THREE.BoxGeometry(0.60, 0.26, 0.045), navyMat);
  const pScr = new THREE.Mesh(
    new THREE.PlaneGeometry(0.48, 0.20),
    new THREE.MeshBasicMaterial({ map: createMiniLcd('PHOTOMETER', '142 mg/L', 'COD • 605 nm', '#14b8a6') })
  );
  pScr.position.set(0, 0, 0.025);
  pPivot.add(pFrame, pScr);

  // Decorative keypad dots under right panel
  const kBar = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.024, 0.02), steelMat);
  kBar.position.set(0, -0.115, 0.025);
  pPivot.add(kBar);

  panelsGroup.add(rPivot, pPivot);
  registerInstrumentPart(root, panelsGroup, partsMeta.cod_dual_panels, handles);

  root.updateMatrixWorld(true);
  const boundingBox = new THREE.Box3().setFromObject(root);
  const triangleCount = countObjectTriangles(root);

  return { root, parts: handles, source: 'procedural', triangleCount, boundingBox };
}
