import * as THREE from 'three';
import type {
  Instrument3DAssembly,
  Instrument3DCameraPreset,
  Instrument3DPartHandle,
  Instrument3DPartMetadata,
} from '../../types/instrument3DModel';
import { countObjectTriangles, registerInstrumentPart } from '../instrument3DGlbLoader';

export const partsMeta: Record<string, Instrument3DPartMetadata> = {
  an_chamber_airlock: {
    id: 'an_chamber_airlock',
    nameAr: 'قاعدة الحجرة وهيكل غرفة التمرير الجانبية',
    nameEn: 'Chamber Base & Side Airlock Pass-Box',
    roleAr:
      'قاعدة مشتركة تجمع حجرة العمل اللاهوائية الشفافة يساراً مع غرفة تمرير جانبية (Airlock) لتبادل العينات دون إدخال الأكسجين، ووعاء GasPak يميناً.',
    roleEn:
      'Unified base supporting the left transparent anaerobic glovebox with its side airlock pass-box and the right GasPak jar station.',
    specsAr: 'قاعدة موحدة • غرفة تمرير Airlock • جو خالٍ من O₂',
    specsEn: 'Unified Station • Side Airlock • Oxygen-Free Bay',
    accentHex: '#1E293B',
    explodeOffset: [0, 0, 0],
  },
  an_acrylic_gloveports: {
    id: 'an_acrylic_gloveports',
    nameAr: 'اللوح الأمامي الشفاف وفتحتا القفازات',
    nameEn: 'Transparent Front Acrylic Panel & Glove Ports',
    roleAr:
      'واجهة أمامية مائلة من الأكريليك الشفاف السميك تضم فتحتين بيضاويتين محكمتين للقفازات لإجراء عمليات الزرع الميكروبي داخل جو لاهوائي.',
    roleEn:
      'Sloped clear acrylic viewing fascia fitted with twin oval sealing glove ports enabling manual plating inside strict anaerobic gas.',
    specsAr: 'أكريليك سميك شفاف • فتحتا قفازات محكمتان • إغلاق O-Ring',
    specsEn: 'Clear Acrylic Front • Dual Glove Ports • Sealed',
    accentHex: '#38BDF8',
    explodeOffset: [-0.14, 0.02, 0.22],
  },
  an_catalyst_sensor: {
    id: 'an_catalyst_sensor',
    nameAr: 'خرطوشة المحفز الهيدروجيني ومروحة التدوير وحساس الأكسجين',
    nameEn: 'Catalyst Pack, Circulation Fan & O₂ Sensor',
    roleAr:
      'علبة محفز البلاديوم تتفاعل مع الهيدروجين لتحويل آثار الأكسجين إلى ماء، ومروحة تدوير غاز متصلة بمحلل O₂/CO₂ رقمي.',
    roleEn:
      'Palladium catalyst cartridge removing residual O₂ trace gas, driven by a circulation fan monitored by the O₂/CO₂ analyzer readout.',
    specsAr: 'محفز بلاديوم • مروحة تدوير غاز • قراءة O₂/CO₂',
    specsEn: 'Catalyst Pack • Gas Fan • O₂ <0.1% Analyzer',
    accentHex: '#0D9488',
    explodeOffset: [-0.14, 0.16, 0],
  },
  an_gaspak_jar: {
    id: 'an_gaspak_jar',
    nameAr: 'وعاء GasPak الزجاجي/الأكريليك بغطائه ومشبك الإحكام',
    nameEn: 'GasPak Anaerobic Jar, Clamp Lid & Gasket',
    roleAr:
      'وعاء أسطواني شفاف متين مزوّد بغطاء محكم بحشية مطاطية ومشبك فولاذي علوي لتحضين الأطباق اللاهوائية وفق USP <62>/<71>.',
    roleEn:
      'Transparent cylindrical GasPak anaerobic jar sealed with an O-ring gasket lid and overhead stainless locking clamp screw.',
    specsAr: 'وعاء أكريليك محكم • مشبك قفل فولاذي • USP <62>/<71>',
    specsEn: 'Sealed Anaerobic Jar • Clamp Lid • O-Ring Seal',
    accentHex: '#06B6D4',
    explodeOffset: [0.14, 0.16, 0],
  },
  an_rack_sachet: {
    id: 'an_rack_sachet',
    nameAr: 'حامل أطباق بتري الداخلي وكيس توليد الغاز ومؤشر اللاهوائية',
    nameEn: 'Petri Dish Rack, GasPak Sachet & Indicator Strip',
    roleAr:
      'حامل معدني مكدّس بأطباق بتري للزرع اللاهوائي مع كيس توليد الغاز (GasPak Sachet) وشريط مؤشر تغيّر اللون لتأكيد غياب الأكسجين.',
    roleEn:
      'Stacked Petri dish carrier resting inside the jar alongside a GasPak H₂/CO₂ generating sachet and colorimetric anaerobic indicator strip.',
    specsAr: 'حامل أطباق بتري • كيس توليد الغاز • شريط مؤشر O₂',
    specsEn: 'Dish Rack • GasPak Sachet • Indicator Strip',
    accentHex: '#F59E0B',
    explodeOffset: [0.14, 0.02, 0.22],
  },
};

export const cameraPreset: Instrument3DCameraPreset = {
  viewDirection: [1.74, 0.94, 3.20],
  fovDeg: 36,
  targetHeightFill: 0.62,
  usableHeightMarginFactor: 0.94,
  targetWidthFill: 0.88,
};

function createO2ReadoutTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 320;
  canvas.height = 128;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#07131e';
    ctx.fillRect(0, 0, 320, 128);
    ctx.strokeStyle = '#0d9488';
    ctx.lineWidth = 4;
    ctx.strokeRect(4, 4, 312, 120);
    ctx.fillStyle = '#38bdf8';
    ctx.font = 'bold 34px ui-monospace, monospace';
    ctx.fillText('O₂: 0.0%', 20, 56);
    ctx.fillStyle = '#2dd4bf';
    ctx.font = 'bold 28px ui-monospace, monospace';
    ctx.fillText('CO₂: 5.0%', 20, 98);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

export function build(): Instrument3DAssembly {
  const root = new THREE.Group();
  root.name = 'generic_anaerobic_chamber_procedural';
  const handles: Instrument3DPartHandle[] = [];

  const bodyWhite = new THREE.MeshStandardMaterial({ color: 0xecf1f7, roughness: 0.28, metalness: 0.22 });
  const navyMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.42, metalness: 0.34 });
  const slateMat = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.46, metalness: 0.40 });
  const steelMat = new THREE.MeshStandardMaterial({ color: 0xdbe3ec, roughness: 0.18, metalness: 0.88 });
  const tealMat = new THREE.MeshStandardMaterial({ color: 0x0d9488, roughness: 0.28, metalness: 0.22 });
  const cyanMat = new THREE.MeshStandardMaterial({ color: 0x06b6d4, roughness: 0.26, metalness: 0.22 });
  const amberMat = new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.34, metalness: 0.16 });
  const agarMat = new THREE.MeshStandardMaterial({ color: 0xfde68a, roughness: 0.45, metalness: 0.02 });
  const rubberMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.90 });
  const acrylicMat = new THREE.MeshStandardMaterial({
    color: 0xe0f2fe,
    transparent: true,
    opacity: 0.26,
    roughness: 0.08,
    depthWrite: false,
    side: THREE.DoubleSide,
  });

  const footH = 0.036;
  const plinthH = 0.08;
  const deckY = footH + plinthH; // 0.116
  const boxX = -0.18;
  const jarX = 0.34;

  // 1. CHAMBER BASE & SIDE AIRLOCK PASS-BOX (FIXED)
  const baseGroup = new THREE.Group();
  [
    [-0.48, -0.22],
    [0.48, -0.22],
    [-0.48, 0.22],
    [0.48, 0.22],
  ].forEach(([fx, fz]) => {
    const f = new THREE.Mesh(new THREE.CylinderGeometry(0.034, 0.042, footH, 14), rubberMat);
    f.position.set(fx, footH / 2, fz);
    baseGroup.add(f);
  });

  const plinth = new THREE.Mesh(new THREE.BoxGeometry(1.10, plinthH, 0.54), navyMat);
  plinth.position.set(0, footH + plinthH / 2, 0);
  const deckPlate = new THREE.Mesh(new THREE.BoxGeometry(1.08, 0.022, 0.52), bodyWhite);
  deckPlate.position.set(0, deckY + 0.008, 0);
  const tealStrip = new THREE.Mesh(new THREE.BoxGeometry(1.106, 0.018, 0.546), tealMat);
  tealStrip.position.set(0, footH + 0.04, 0);

  // Left glovebox rear/side frame
  const gbBack = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.44, 0.045), bodyWhite);
  gbBack.position.set(boxX, deckY + 0.24, -0.20);
  const gbTop = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.036, 0.42), navyMat);
  gbTop.position.set(boxX, deckY + 0.45, -0.01);
  const gbFloor = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.024, 0.42), slateMat);
  gbFloor.position.set(boxX, deckY + 0.03, -0.01);
  const gbRightWall = new THREE.Mesh(new THREE.BoxGeometry(0.028, 0.42, 0.40), acrylicMat);
  gbRightWall.position.set(boxX + 0.27, deckY + 0.24, -0.01);

  // Side airlock pass-box attached to far left of glovebox
  const airlock = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.24, 0.24), bodyWhite);
  airlock.position.set(-0.50, deckY + 0.16, 0.0);
  const airlockDoor = new THREE.Mesh(new THREE.BoxGeometry(0.024, 0.20, 0.20), navyMat);
  airlockDoor.position.set(-0.595, deckY + 0.16, 0.0);
  const airlockKnob = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.024, 0.024, 12), tealMat);
  airlockKnob.rotation.z = Math.PI / 2;
  airlockKnob.position.set(-0.61, deckY + 0.16, 0.0);

  baseGroup.add(plinth, deckPlate, tealStrip, gbBack, gbTop, gbFloor, gbRightWall, airlock, airlockDoor, airlockKnob);
  registerInstrumentPart(root, baseGroup, partsMeta.an_chamber_airlock, handles);

  // 2. TRANSPARENT FRONT ACRYLIC PANEL & GLOVE PORTS (-X, +Z)
  const frontGroup = new THREE.Group();
  const frontPivot = new THREE.Group();
  frontPivot.position.set(boxX, deckY + 0.24, 0.19);
  frontPivot.rotation.x = -0.10;
  const frontGlass = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.40, 0.018), acrylicMat);
  const frameB = new THREE.Mesh(new THREE.BoxGeometry(0.57, 0.022, 0.028), navyMat);
  frameB.position.set(0, -0.19, 0);
  // Twin oval glove port sealing rings
  [-0.14, 0.14].forEach((gx) => {
    const portRing = new THREE.Mesh(new THREE.TorusGeometry(0.072, 0.014, 10, 22), tealMat);
    portRing.scale.set(1.12, 0.88, 1);
    portRing.position.set(gx, -0.04, 0.014);
    const portInner = new THREE.Mesh(new THREE.TorusGeometry(0.064, 0.008, 8, 20), rubberMat);
    portInner.scale.set(1.12, 0.88, 1);
    portInner.position.set(gx, -0.04, 0.020);
    frontPivot.add(portRing, portInner);
  });
  frontPivot.add(frontGlass, frameB);
  frontGroup.add(frontPivot);
  registerInstrumentPart(root, frontGroup, partsMeta.an_acrylic_gloveports, handles);

  // 3. CATALYST PACK, CIRCULATION FAN & O₂ SENSOR (-X, +Y)
  const catGroup = new THREE.Group();
  const catalyst = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.14, 0.09), steelMat);
  catalyst.position.set(boxX - 0.12, deckY + 0.34, -0.12);
  const fan = new THREE.Mesh(new THREE.CylinderGeometry(0.056, 0.056, 0.042, 16), cyanMat);
  fan.rotation.x = Math.PI / 2;
  fan.position.set(boxX + 0.10, deckY + 0.34, -0.13);
  // Top O2/CO2 readout console
  const o2Box = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.10, 0.10), navyMat);
  o2Box.position.set(boxX, deckY + 0.515, 0.05);
  const o2Lcd = new THREE.Mesh(new THREE.PlaneGeometry(0.20, 0.076), new THREE.MeshBasicMaterial({ map: createO2ReadoutTexture() }));
  o2Lcd.position.set(boxX, deckY + 0.515, 0.102);

  catGroup.add(catalyst, fan, o2Box, o2Lcd);
  registerInstrumentPart(root, catGroup, partsMeta.an_catalyst_sensor, handles);

  // 4. GASPAK ANAEROBIC JAR, CLAMP LID & GASKET (+X, +Y)
  const jarGroup = new THREE.Group();
  const jarWall = new THREE.Mesh(new THREE.CylinderGeometry(0.145, 0.145, 0.34, 24), acrylicMat);
  jarWall.position.set(jarX, deckY + 0.19, 0);
  const jarRim = new THREE.Mesh(new THREE.TorusGeometry(0.145, 0.012, 8, 24), rubberMat);
  jarRim.rotation.x = Math.PI / 2;
  jarRim.position.set(jarX, deckY + 0.36, 0);
  const jarLid = new THREE.Mesh(new THREE.CylinderGeometry(0.152, 0.152, 0.032, 24), navyMat);
  jarLid.position.set(jarX, deckY + 0.382, 0);
  // Overhead steel clamp bridge + locking screw knob
  const clampBar = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.024, 0.044), steelMat);
  clampBar.position.set(jarX, deckY + 0.425, 0);
  const screwKnob = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.036, 0.028, 12), cyanMat);
  screwKnob.position.set(jarX, deckY + 0.456, 0);

  jarGroup.add(jarWall, jarRim, jarLid, clampBar, screwKnob);
  registerInstrumentPart(root, jarGroup, partsMeta.an_gaspak_jar, handles);

  // 5. PETRI DISH RACK, GASPAK SACHET & INDICATOR STRIP (+X, +Z)
  const rackGroup = new THREE.Group();
  const rackBase = new THREE.Mesh(new THREE.CylinderGeometry(0.112, 0.112, 0.012, 20), steelMat);
  rackBase.position.set(jarX, deckY + 0.036, 0);
  for (let i = 0; i < 4; i++) {
    const dish = new THREE.Mesh(new THREE.CylinderGeometry(0.088, 0.088, 0.026, 20), agarMat);
    dish.position.set(jarX, deckY + 0.068 + i * 0.044, 0);
    rackGroup.add(dish);
  }
  // GasPak H2/CO2 generating sachet & anaerobic indicator strip
  const sachet = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.12, 0.018), bodyWhite);
  sachet.position.set(jarX + 0.095, deckY + 0.14, 0.04);
  const indicator = new THREE.Mesh(new THREE.BoxGeometry(0.020, 0.14, 0.008), amberMat);
  indicator.position.set(jarX - 0.105, deckY + 0.16, 0.06);

  rackGroup.add(rackBase, sachet, indicator);
  registerInstrumentPart(root, rackGroup, partsMeta.an_rack_sachet, handles);

  root.updateMatrixWorld(true);
  const boundingBox = new THREE.Box3().setFromObject(root);
  const triangleCount = countObjectTriangles(root);

  return { root, parts: handles, source: 'procedural', triangleCount, boundingBox };
}
