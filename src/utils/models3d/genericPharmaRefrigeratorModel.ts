import * as THREE from 'three';
import type {
  Instrument3DAssembly,
  Instrument3DCameraPreset,
  Instrument3DPartHandle,
  Instrument3DPartMetadata,
} from '../../types/instrument3DModel';
import { countObjectTriangles, registerInstrumentPart } from '../instrument3DGlbLoader';

export const partsMeta: Record<string, Instrument3DPartMetadata> = {
  pr_insulated_cabinet: {
    id: 'pr_insulated_cabinet',
    nameAr: 'الهيكل المعزول ومقصورة الحفظ الداخلية',
    nameEn: 'Insulated Cabinet & Inner Liner',
    roleAr:
      'خزانة تبريد صيدلانية بيضاء عالية العزل بطبقة بولي يوريثان كثيفة تحافظ على استقرار الحرارة (2–8 °C) مع إضاءة LED داخلية باردة.',
    roleEn:
      'High-density insulated pharmaceutical cabinet holding a stable 2–8 °C cold zone with low-heat internal LED illumination.',
    specsAr: 'عزل حراري كثيف • بطانة داخلية نظيفة • إضاءة باردة',
    specsEn: 'High-Density Insulation • Clean Liner • Cold LED Strip',
    accentHex: '#1E293B',
    explodeOffset: [0, 0, 0],
  },
  pr_glass_door: {
    id: 'pr_glass_door',
    nameAr: 'الباب الزجاجي المزدوج ومقبض القفل',
    nameEn: 'Double-Pane Glass Door & Security Lock',
    roleAr:
      'باب زجاجي شفاف مزدوج الطبقة يمنع التكاثف ويسمح بفحص العينات واللقاحات قبل الفتح مع قفل أمان بمفتاح لمنع الوصول غير المصرّح به.',
    roleEn:
      'Anti-condensation double-pane glass door letting staff inspect inventory before opening, secured with a physical cylinder lock.',
    specsAr: 'زجاج مزدوج مانع للتكاثف • قفل مفتاح • مقبض فيروزي طويل',
    specsEn: 'Double-Pane Glass • Keyed Lock • Full-Height Handle',
    accentHex: '#38BDF8',
    explodeOffset: [0, 0, 0.44],
  },
  pr_shelves_samples: {
    id: 'pr_shelves_samples',
    nameAr: 'الرفوف المعدنية القابلة للتعديل وعبوات العينات',
    nameEn: 'Adjustable Shelves & Quarantine Sample Boxes',
    roleAr:
      'أربعة رفوف معدنية مخرّمة قابلة لضبط الارتفاع تسمح بمرور الهواء البارد بحرية حول صناديق العينات وعبوات الأمبولات واللقاحات.',
    roleEn:
      'Four height-adjustable perforated shelves promoting free cold-air flow around color-coded quarantine sample boxes and vial trays.',
    specsAr: '4 رفوف معدنية • صناديق عينات ملوّنة • صواني أمبولات',
    specsEn: '4 Adjustable Shelves • Sample Boxes • Vial Trays',
    accentHex: '#06B6D4',
    explodeOffset: [-0.36, 0.0, 0.40],
  },
  pr_evaporator_fan: {
    id: 'pr_evaporator_fan',
    nameAr: 'وحدة المبخر ومروحة التدوير الهوائي الداخلية',
    nameEn: 'Evaporator Unit & Forced-Air Fan',
    roleAr:
      'مبخر ألمنيوم ذو زعانف ومروحة تدوير قسري في أعلى الحجرة لضمان تجانس الحرارة بين الرف العلوي والسفلي دون نقاط تجمد.',
    roleEn:
      'Finned aluminum evaporator core paired with a forced-air axial fan equalizing temperature top-to-bottom with zero cold spots.',
    specsAr: 'تبريد قسري متجانس • زعانف ألمنيوم • إزالة صقيع ذكية',
    specsEn: 'Forced-Air Cooling • Finned Core • Auto Defrost',
    accentHex: '#64748B',
    explodeOffset: [0, 0.24, -0.04],
  },
  pr_compressor_deck: {
    id: 'pr_compressor_deck',
    nameAr: 'الضاغط والمكثف السفلي/الخلفي',
    nameEn: 'Compressor & Condenser Deck',
    roleAr:
      'قلب منظومة التبريد الميكانيكية في حجرة معزولة أسفل/خلف الثلاجة يضم الضاغط المغلق وشبكة المكثف ومروحة التبريد.',
    roleEn:
      'Mechanical refrigeration deck tucked behind the lower louver panel housing the sealed compressor, capillary loop, and finned condenser.',
    specsAr: 'ضاغط صيدلاني هادئ • مكثف ذو زعانف • غاز صديق للبيئة',
    specsEn: 'Hermetic Compressor • Finned Condenser • CFC-Free',
    accentHex: '#F59E0B',
    explodeOffset: [0.34, 0.16, 0.08],
  },
  pr_controller_alarm: {
    id: 'pr_controller_alarm',
    nameAr: 'وحدة التحكم الرقمية ومسبار الحرارة ومسجل البيانات',
    nameEn: 'Digital Controller (2–8 °C), Probe & Alarm Panel',
    roleAr:
      'شاشة رقمية علوية تعرض الحرارة بدقة (4.2 °C) ومنبهاً ضوئياً/صوتياً لأي انحراف خارج نطاق 2–8 °C مع منفذ لتصدير سجل البيانات.',
    roleEn:
      'Upper precision controller reading 4.2 °C with visual/audible out-of-range alarms (2–8 °C) and a USB data-logger download port.',
    specsAr: 'نطاق 2–8 °C • إنذار مرئي • سجل بيانات USB',
    specsEn: '2–8 °C Range • Visual Alarm • USB Data Logger',
    accentHex: '#0D9488',
    explodeOffset: [0.32, 0.08, 0.34],
  },
};

export const cameraPreset: Instrument3DCameraPreset = {
  viewDirection: [1.85, 0.72, 3.12],
  fovDeg: 36,
  targetHeightFill: 0.66,
  usableHeightMarginFactor: 0.94,
  targetWidthFill: 0.85,
};

function createPharmaControllerTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 144;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#071422';
    ctx.fillRect(0, 0, 512, 144);
    ctx.strokeStyle = '#0d9488';
    ctx.lineWidth = 4;
    ctx.strokeRect(8, 8, 496, 128);

    ctx.fillStyle = '#10b981';
    ctx.fillRect(20, 22, 14, 100);

    ctx.fillStyle = '#94a3b8';
    ctx.font = 'bold 17px ui-monospace, monospace';
    ctx.fillText('PHARMA COLD STORAGE  •  2–8 °C', 52, 42);

    ctx.fillStyle = '#38bdf8';
    ctx.font = 'bold 56px ui-monospace, monospace';
    ctx.fillText('4.2 °C', 52, 108);

    ctx.fillStyle = '#10b981';
    ctx.font = 'bold 22px ui-monospace, monospace';
    ctx.fillText('● SAFE', 310, 74);
    ctx.fillStyle = '#fbbf24';
    ctx.font = 'bold 17px ui-monospace, monospace';
    ctx.fillText('LOG: USB ACTIVE', 310, 108);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  return tex;
}

export function build(): Instrument3DAssembly {
  const root = new THREE.Group();
  root.name = 'generic_pharma_refrigerator_procedural';
  const handles: Instrument3DPartHandle[] = [];

  const bodyWhite = new THREE.MeshStandardMaterial({ color: 0xf4f7fb, roughness: 0.3, metalness: 0.08 });
  const linerMat = new THREE.MeshStandardMaterial({ color: 0xe6eef6, roughness: 0.36, metalness: 0.06 });
  const navyMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.42, metalness: 0.3 });
  const slateMat = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.46, metalness: 0.36 });
  const steelMat = new THREE.MeshStandardMaterial({ color: 0xcbd5e1, roughness: 0.22, metalness: 0.82 });
  const tealMat = new THREE.MeshStandardMaterial({ color: 0x0d9488, roughness: 0.28, metalness: 0.24 });
  const cyanMat = new THREE.MeshStandardMaterial({ color: 0x06b6d4, roughness: 0.28, metalness: 0.22 });
  const blueBox = new THREE.MeshStandardMaterial({ color: 0x0284c7, roughness: 0.45, metalness: 0.06 });
  const amberBox = new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.42, metalness: 0.06 });
  const copperMat = new THREE.MeshStandardMaterial({ color: 0xd97706, roughness: 0.28, metalness: 0.82 });
  const alarmMat = new THREE.MeshStandardMaterial({
    color: 0x10b981,
    emissive: 0x059669,
    emissiveIntensity: 0.6,
    roughness: 0.2,
  });
  const rubberMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.9 });
  const glassMat = new THREE.MeshStandardMaterial({
    color: 0xdbeafe,
    transparent: true,
    opacity: 0.28,
    roughness: 0.06,
    depthWrite: false,
  });

  const footH = 0.036;
  const W = 0.94;
  const D = 0.78;
  const totalH = 1.80;

  // 1. INSULATED CABINET & INNER LINER (FIXED)
  const cabGroup = new THREE.Group();
  [
    [-0.38, -0.30],
    [0.38, -0.30],
    [-0.38, 0.30],
    [0.38, 0.30],
  ].forEach(([fx, fz]) => {
    const f = new THREE.Mesh(new THREE.CylinderGeometry(0.044, 0.052, footH, 12), rubberMat);
    f.position.set(fx, footH / 2, fz);
    cabGroup.add(f);
  });

  const baseComp = new THREE.Mesh(new THREE.BoxGeometry(W, 0.22, D), navyMat);
  baseComp.position.set(0, footH + 0.11, 0);

  const wallT = 0.06;
  const intBaseY = footH + 0.22;
  const intH = 1.34;
  const leftW = new THREE.Mesh(new THREE.BoxGeometry(wallT, intH, D), bodyWhite);
  leftW.position.set(-W / 2 + wallT / 2, intBaseY + intH / 2, 0);
  const rightW = new THREE.Mesh(new THREE.BoxGeometry(wallT, intH, D), bodyWhite);
  rightW.position.set(W / 2 - wallT / 2, intBaseY + intH / 2, 0);
  const backW = new THREE.Mesh(new THREE.BoxGeometry(W - wallT * 2, intH, wallT), linerMat);
  backW.position.set(0, intBaseY + intH / 2, -D / 2 + wallT / 2);
  const header = new THREE.Mesh(new THREE.BoxGeometry(W, 0.24, D), bodyWhite);
  header.position.set(0, intBaseY + intH + 0.12, 0);
  const headerCap = new THREE.Mesh(new THREE.BoxGeometry(W + 0.02, 0.036, D + 0.02), navyMat);
  headerCap.position.set(0, footH + totalH - 0.018, 0);
  const tealAccent = new THREE.Mesh(new THREE.BoxGeometry(W + 0.02, 0.022, 0.03), tealMat);
  tealAccent.position.set(0, intBaseY + intH + 0.015, D / 2 + 0.008);

  // Cool white-blue LED strip inside upper chamber
  const ledStrip = new THREE.Mesh(
    new THREE.BoxGeometry(0.025, 1.18, 0.03),
    new THREE.MeshBasicMaterial({ color: 0xe0f2fe })
  );
  ledStrip.position.set(-W / 2 + wallT + 0.02, intBaseY + intH / 2, D / 2 - 0.10);

  cabGroup.add(baseComp, leftW, rightW, backW, header, headerCap, tealAccent, ledStrip);
  registerInstrumentPart(root, cabGroup, partsMeta.pr_insulated_cabinet, handles);

  // 2. DOUBLE-PANE GLASS DOOR & SECURITY LOCK (+Z)
  const doorGroup = new THREE.Group();
  const dZ = D / 2 + 0.02;
  const dY = intBaseY + intH / 2;
  const stileW = 0.065;

  const dTop = new THREE.Mesh(new THREE.BoxGeometry(W - 0.04, stileW, 0.04), navyMat);
  dTop.position.set(0, dY + intH / 2 - stileW / 2, dZ);
  const dBot = new THREE.Mesh(new THREE.BoxGeometry(W - 0.04, stileW, 0.04), navyMat);
  dBot.position.set(0, dY - intH / 2 + stileW / 2, dZ);
  const dLeft = new THREE.Mesh(new THREE.BoxGeometry(stileW, intH - stileW * 2, 0.04), navyMat);
  dLeft.position.set(-W / 2 + 0.02 + stileW / 2, dY, dZ);
  const dRight = dLeft.clone();
  dRight.position.x = W / 2 - 0.02 - stileW / 2;

  const pane = new THREE.Mesh(new THREE.BoxGeometry(W - stileW * 2 - 0.04, intH - stileW * 2, 0.018), glassMat);
  pane.position.set(0, dY, dZ);

  const handle = new THREE.Mesh(new THREE.BoxGeometry(0.032, 0.72, 0.046), tealMat);
  handle.position.set(-W / 2 + 0.08, dY, dZ + 0.045);
  const keyLock = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.028, 12), steelMat);
  keyLock.rotation.x = Math.PI / 2;
  keyLock.position.set(-W / 2 + 0.08, dY - 0.48, dZ + 0.026);

  doorGroup.add(dTop, dBot, dLeft, dRight, pane, handle, keyLock);
  registerInstrumentPart(root, doorGroup, partsMeta.pr_glass_door, handles);

  // 3. 4 ADJUSTABLE SHELVES & SAMPLE BOXES (-X, +Z)
  const shelfGroup = new THREE.Group();
  const boxMats = [tealMat, blueBox, amberBox, navyMat];
  [0.24, 0.56, 0.88, 1.16].forEach((sy, idx) => {
    const y = intBaseY + sy;
    const shelf = new THREE.Mesh(new THREE.BoxGeometry(W - 0.16, 0.018, D - 0.18), steelMat);
    shelf.position.set(0, y, 0.02);
    shelfGroup.add(shelf);

    // Sample boxes & vial trays arranged cleanly per shelf
    if (idx === 0) {
      const b1 = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.16, 0.28), blueBox);
      b1.position.set(-0.18, y + 0.09, 0.04);
      const b2 = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.14, 0.26), tealMat);
      b2.position.set(0.18, y + 0.08, 0.04);
      shelfGroup.add(b1, b2);
    } else if (idx === 1) {
      const tray = new THREE.Mesh(new THREE.BoxGeometry(0.58, 0.045, 0.30), slateMat);
      tray.position.set(0, y + 0.032, 0.04);
      shelfGroup.add(tray);
      for (let v = 0; v < 5; v++) {
        const vial = new THREE.Mesh(new THREE.CylinderGeometry(0.026, 0.026, 0.095, 10), glassMat);
        vial.position.set(-0.20 + v * 0.10, y + 0.09, 0.04);
        const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.028, 0.02, 10), v % 2 === 0 ? cyanMat : amberBox);
        cap.position.set(-0.20 + v * 0.10, y + 0.145, 0.04);
        shelfGroup.add(vial, cap);
      }
    } else {
      const bA = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.13, 0.26), boxMats[idx % 4]);
      bA.position.set(-0.20, y + 0.074, 0.02);
      const bB = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.11, 0.24), boxMats[(idx + 1) % 4]);
      bB.position.set(0.06, y + 0.064, 0.04);
      const bC = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.14, 0.24), amberBox);
      bC.position.set(0.28, y + 0.078, 0.02);
      shelfGroup.add(bA, bB, bC);
    }
  });
  registerInstrumentPart(root, shelfGroup, partsMeta.pr_shelves_samples, handles);

  // 4. EVAPORATOR UNIT & FORCED-AIR FAN (+Y inside)
  const evapGroup = new THREE.Group();
  const evapY = intBaseY + intH - 0.14;
  const evapCore = new THREE.Mesh(new THREE.BoxGeometry(0.58, 0.16, 0.16), steelMat);
  evapCore.position.set(0, evapY, -D / 2 + 0.16);
  const fanShroud = new THREE.Mesh(new THREE.TorusGeometry(0.095, 0.016, 8, 20), navyMat);
  fanShroud.position.set(0, evapY, -D / 2 + 0.245);
  const fanHub = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.028, 0.024, 12), tealMat);
  fanHub.rotation.x = Math.PI / 2;
  fanHub.position.set(0, evapY, -D / 2 + 0.245);
  evapGroup.add(evapCore, fanShroud, fanHub);
  for (let b = 0; b < 4; b++) {
    const blade = new THREE.Mesh(new THREE.BoxGeometry(0.075, 0.022, 0.01), cyanMat);
    const ang = (b * Math.PI) / 2;
    blade.position.set(Math.cos(ang) * 0.048, evapY + Math.sin(ang) * 0.048, -D / 2 + 0.245);
    blade.rotation.z = ang + 0.4;
    evapGroup.add(blade);
  }
  registerInstrumentPart(root, evapGroup, partsMeta.pr_evaporator_fan, handles);

  // 5. COMPRESSOR & CONDENSER DECK (+X, +Y)
  const compGroup = new THREE.Group();
  const dome = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.105, 0.16, 16), rubberMat);
  dome.position.set(-0.14, footH + 0.11, -0.06);
  const condRad = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.15, 0.09), slateMat);
  condRad.position.set(0.18, footH + 0.11, -0.08);
  const capLoop = new THREE.Mesh(new THREE.TorusGeometry(0.055, 0.008, 6, 18), copperMat);
  capLoop.rotation.x = Math.PI / 2;
  capLoop.position.set(0.02, footH + 0.17, -0.06);
  compGroup.add(dome, condRad, capLoop);
  registerInstrumentPart(root, compGroup, partsMeta.pr_compressor_deck, handles);

  // 6. DIGITAL CONTROLLER (2–8 °C), PROBE & ALARM PANEL (+X, +Z)
  const ctrlGroup = new THREE.Group();
  const cY = intBaseY + intH + 0.12;
  const ctrlBezel = new THREE.Mesh(new THREE.BoxGeometry(0.58, 0.16, 0.04), navyMat);
  ctrlBezel.position.set(-0.08, cY, D / 2 + 0.014);
  const ctrlFace = new THREE.Mesh(
    new THREE.PlaneGeometry(0.52, 0.135),
    new THREE.MeshBasicMaterial({ map: createPharmaControllerTexture() })
  );
  ctrlFace.position.set(-0.08, cY, D / 2 + 0.036);

  const alarmBeacon = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.028, 0.04, 12), alarmMat);
  alarmBeacon.position.set(0.30, cY + 0.02, D / 2 + 0.016);
  const usbPort = new THREE.Mesh(new THREE.BoxGeometry(0.048, 0.022, 0.018), tealMat);
  usbPort.position.set(0.30, cY - 0.04, D / 2 + 0.014);
  const probe = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, 0.24, 8), steelMat);
  probe.position.set(0.30, intBaseY + intH - 0.20, -0.06);

  ctrlGroup.add(ctrlBezel, ctrlFace, alarmBeacon, usbPort, probe);
  registerInstrumentPart(root, ctrlGroup, partsMeta.pr_controller_alarm, handles);

  root.updateMatrixWorld(true);
  const boundingBox = new THREE.Box3().setFromObject(root);
  const triangleCount = countObjectTriangles(root);

  return { root, parts: handles, source: 'procedural', triangleCount, boundingBox };
}
