import * as THREE from 'three';
import type {
  Instrument3DAssembly,
  Instrument3DCameraPreset,
  Instrument3DPartHandle,
  Instrument3DPartMetadata,
} from '../../types/instrument3DModel';
import { countObjectTriangles, registerInstrumentPart } from '../instrument3DGlbLoader';

export const partsMeta: Record<string, Instrument3DPartMetadata> = {
  mf_outer_shell: {
    id: 'mf_outer_shell',
    nameAr: 'الهيكل الفولاذي الخارجي وممرات التبريد الهوائي',
    nameEn: 'Outer Steel Shell & Cooling Air Jacket',
    roleAr:
      'يعزل الحرارة الداخلية القصوى عبر غلاف فولاذي مزدوج الجدران بفتحات تبريد جانبية تحافظ على برودة السطح الخارجي للمختبر.',
    roleEn:
      'Double-walled ventilated steel outer housing channels cooling air around the insulation block to maintain safe exterior surface temperatures.',
    specsAr: 'هيكل فولاذي مزدوج • تهوية طبيعية • حتى 1200 °C داخلياً',
    specsEn: 'Double-Wall Air Jacket • Powder-Coated Steel • 1200 °C Class',
    accentHex: '#1E293B',
    explodeOffset: [0, 0, 0],
  },
  mf_ceramic_chamber: {
    id: 'mf_ceramic_chamber',
    nameAr: 'الحجرة الخزفية العازلة وملفات التسخين',
    nameEn: 'Alumina Ceramic Muffle Chamber & Heating Elements',
    roleAr:
      'حجرة من ألياف الألومينا العازلة مزوّدة بملفات تسخين جانبية عالية المقاومة توفر توزيعاً حرارياً متجانساً لعمليات الترميد والكالسيوم.',
    roleEn:
      'Low-thermal-mass alumina-fiber muffle chamber lined with embedded resistance heating elements delivering uniform radial heating for ashing.',
    specsAr: 'ألومينا حرارية عالية النقاء • ملفات جانبية • تسخين متجانس',
    specsEn: 'Alumina Ceramic Insulation • Embedded Coils • Rapid Ramp',
    accentHex: '#F97316',
    explodeOffset: [0, 0.34, -0.06],
  },
  mf_insulated_door: {
    id: 'mf_insulated_door',
    nameAr: 'الباب الأمامي العازل ومقبض الأمان',
    nameEn: 'Heavy Insulated Door & Interlock Latch',
    roleAr:
      'يحكم إغلاق فوهة الفرن بكتلة سيراميك سميكة ومفتاح فصل أمان يوقف التيار عن الملفات فور فتح الباب لحماية المشغّل.',
    roleEn:
      'Seals the chamber mouth with a dense stepped refractory plug and safety interlock switch cutting heater power instantly on opening.',
    specsAr: 'عزل سيراميك متدرج • قاطع أمان عند الفتح • مقبض معزول',
    specsEn: 'Stepped Ceramic Plug • Door-Open Cutout • Cool-Touch Latch',
    accentHex: '#F59E0B',
    explodeOffset: [0, 0.04, 0.62],
  },
  mf_crucibles_hearth: {
    id: 'mf_crucibles_hearth',
    nameAr: 'الجفنات الخزفية ولوح القاعدة',
    nameEn: 'Porcelain Crucibles & Hearth Plate',
    roleAr:
      'يتحمل لوح كربيد السيليكون الصدمات الحرارية ويحمل الجفنات الخزفية التي تُحرق فيها العينات لتحديد نسبة الرماد المتبقي.',
    roleEn:
      'Thermal-shock-resistant silicon-carbide hearth plate supporting glazed porcelain crucibles for quantitative residue-on-ignition ashing.',
    specsAr: '3 جفنات خزفية • لوح قاعدة SiC • مقاومة صدمات حرارية',
    specsEn: '3 Porcelain Crucibles • SiC Hearth Plate • Ashing Ready',
    accentHex: '#E2E8F0',
    explodeOffset: [0.46, 0.06, 0.44],
  },
  mf_chimney_thermocouple: {
    id: 'mf_chimney_thermocouple',
    nameAr: 'المدخنة العلوية والمزدوجة الحرارية الخلفية',
    nameEn: 'Exhaust Chimney & Type K/S Thermocouple',
    roleAr:
      'تصرّف المدخنة الأبخرة والدخان الناتج عن احتراق المادة العضوية بينما تقيس المزدوجة الحرارية درجة الحجرة الحقيقية بدقة.',
    roleEn:
      'Vents organic combustion fumes upward through the ceramic flue while the rear Type K/S thermocouple feeds closed-loop PID temperature control.',
    specsAr: 'مدخنة خزفية • مزدوجة K/S • حلقة تحكم مغلقة',
    specsEn: 'Top Exhaust Flue • Type K/S Thermocouple • Closed-Loop Feedback',
    accentHex: '#64748B',
    explodeOffset: [-0.46, 0.44, -0.06],
  },
  mf_pid_controller: {
    id: 'mf_pid_controller',
    nameAr: 'لوحة التحكم PID السفلية وشاشة 1100 °C',
    nameEn: 'Bottom PID Controller & Thermal Cutout',
    roleAr:
      'تعرض درجة الحرارة الحالية ونقطة الضبط وتتيح برمجة معدلات الصعود والبقاء مع قاطع حماية مستقل ضد فرط الحرارة.',
    roleEn:
      'Microprocessor PID unit displaying live PV/SP temperatures (1100 °C) alongside ramp/soak programming and an independent over-temp cutout.',
    specsAr: 'تحكم PID مبرمج • شاشة 1100 °C • حماية فرط الحرارة',
    specsEn: 'Programmable PID • 1100 °C Readout • Over-Temp Cutout',
    accentHex: '#0D9488',
    explodeOffset: [0.36, 0.02, 0.56],
  },
};

export const cameraPreset: Instrument3DCameraPreset = {
  viewDirection: [2.0, 1.12, 2.85],
  fovDeg: 36,
  targetHeightFill: 0.66,
  usableHeightMarginFactor: 0.94,
  targetWidthFill: 0.86,
};

function createPidScreenTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 160;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(0, 0, 512, 160);
    ctx.strokeStyle = '#f97316';
    ctx.lineWidth = 4;
    ctx.strokeRect(6, 6, 500, 148);

    ctx.fillStyle = '#94a3b8';
    ctx.font = 'bold 20px ui-monospace, monospace';
    ctx.fillText('PV • MUFFLE FURNACE', 28, 40);
    ctx.fillStyle = '#fb923c';
    ctx.font = 'bold 64px ui-monospace, monospace';
    ctx.fillText('1100 °C', 28, 118);

    ctx.fillStyle = '#2dd4bf';
    ctx.font = 'bold 26px ui-monospace, monospace';
    ctx.fillText('SP 1100', 340, 72);
    ctx.fillStyle = '#cbd5e1';
    ctx.font = 'bold 20px ui-monospace, monospace';
    ctx.fillText('HEAT ON', 340, 116);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  return tex;
}

export function build(): Instrument3DAssembly {
  const root = new THREE.Group();
  root.name = 'generic_muffle_furnace_procedural';
  const handles: Instrument3DPartHandle[] = [];

  const bodyMat = new THREE.MeshStandardMaterial({ color: 0xe5ebf2, roughness: 0.38, metalness: 0.16 });
  const navyMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.44, metalness: 0.3 });
  const slateMat = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.48, metalness: 0.36 });
  const steelMat = new THREE.MeshStandardMaterial({ color: 0xd4dde8, roughness: 0.22, metalness: 0.86 });
  const warningAmber = new THREE.MeshStandardMaterial({ color: 0xf97316, roughness: 0.34, metalness: 0.18 });
  const ceramicMat = new THREE.MeshStandardMaterial({ color: 0xfef3c7, roughness: 0.72, metalness: 0.04 });
  const glowInnerMat = new THREE.MeshStandardMaterial({
    color: 0xfb923c,
    emissive: 0xea580c,
    emissiveIntensity: 0.58,
    roughness: 0.6,
  });
  const coilGlowMat = new THREE.MeshStandardMaterial({
    color: 0xfde047,
    emissive: 0xf97316,
    emissiveIntensity: 0.72,
    roughness: 0.4,
  });
  const porcelainMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.18, metalness: 0.08 });
  const rubberMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.92 });

  // 1. OUTER STEEL SHELL & COOLING AIR JACKET (FIXED)
  const shell = new THREE.Group();
  const footH = 0.045;
  const footGeo = new THREE.CylinderGeometry(0.058, 0.068, footH, 12);
  [
    [-0.46, -0.38],
    [0.46, -0.38],
    [-0.46, 0.38],
    [0.46, 0.38],
  ].forEach(([fx, fz]) => {
    const f = new THREE.Mesh(footGeo, rubberMat);
    f.position.set(fx, footH / 2, fz);
    shell.add(f);
  });

  // Lower control pedestal base
  const plinth = new THREE.Mesh(new THREE.BoxGeometry(1.12, 0.30, 0.96), navyMat);
  plinth.position.set(0, footH + 0.15, 0);

  // Outer hollow frame around muffle opening (top/back/left/right)
  const backPanel = new THREE.Mesh(new THREE.BoxGeometry(1.12, 0.92, 0.14), bodyMat);
  backPanel.position.set(0, footH + 0.76, -0.41);
  const topPanel = new THREE.Mesh(new THREE.BoxGeometry(1.12, 0.14, 0.96), bodyMat);
  topPanel.position.set(0, footH + 1.15, 0);
  const leftPanel = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.78, 0.96), bodyMat);
  leftPanel.position.set(-0.49, footH + 0.76, 0);
  const rightPanel = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.78, 0.96), bodyMat);
  rightPanel.position.set(0.49, footH + 0.76, 0);

  // Thermal warning amber-orange band around upper body
  const band = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.05, 0.98), warningAmber);
  band.position.set(0, footH + 1.12, 0);

  // Side cooling air louver slots
  const louverGeo = new THREE.BoxGeometry(0.02, 0.028, 0.62);
  [-0.14, -0.06, 0.02, 0.10, 0.18].forEach((ly) => {
    const lL = new THREE.Mesh(louverGeo, slateMat);
    lL.position.set(-0.565, footH + 0.72 + ly, -0.02);
    const lR = new THREE.Mesh(louverGeo, slateMat);
    lR.position.set(0.565, footH + 0.72 + ly, -0.02);
    shell.add(lL, lR);
  });

  shell.add(plinth, backPanel, topPanel, leftPanel, rightPanel, band);
  registerInstrumentPart(root, shell, partsMeta.mf_outer_shell, handles);

  // 2. ALUMINA CERAMIC MUFFLE CHAMBER & HEATING ELEMENTS (+Y)
  const chamberGroup = new THREE.Group();
  const cY = footH + 0.72;
  const cInnerBack = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.56, 0.08), glowInnerMat);
  cInnerBack.position.set(0, cY, -0.28);
  const cFloor = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.08, 0.64), ceramicMat);
  cFloor.position.set(0, cY - 0.28, 0.02);
  const cRoof = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.08, 0.64), glowInnerMat);
  cRoof.position.set(0, cY + 0.28, 0.02);
  const cSideL = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.56, 0.64), ceramicMat);
  cSideL.position.set(-0.36, cY, 0.02);
  const cSideR = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.56, 0.64), ceramicMat);
  cSideR.position.set(0.36, cY, 0.02);

  // Glowing side heating coil bars
  const coilGeo = new THREE.CylinderGeometry(0.016, 0.016, 0.52, 8);
  [-0.14, 0, 0.14].forEach((cy) => {
    const kL = new THREE.Mesh(coilGeo, coilGlowMat);
    kL.rotation.x = Math.PI / 2;
    kL.position.set(-0.305, cY + cy, 0.02);
    const kR = new THREE.Mesh(coilGeo, coilGlowMat);
    kR.rotation.x = Math.PI / 2;
    kR.position.set(0.305, cY + cy, 0.02);
    chamberGroup.add(kL, kR);
  });

  chamberGroup.add(cInnerBack, cFloor, cRoof, cSideL, cSideR);
  registerInstrumentPart(root, chamberGroup, partsMeta.mf_ceramic_chamber, handles);

  // 3. HEAVY INSULATED FRONT DOOR & INTERLOCK LATCH (+Z)
  const doorGroup = new THREE.Group();
  const doorOuter = new THREE.Mesh(new THREE.BoxGeometry(0.96, 0.72, 0.14), bodyMat);
  doorOuter.position.set(0, cY, 0.48);
  const doorBorder = new THREE.Mesh(new THREE.BoxGeometry(0.98, 0.74, 0.06), slateMat);
  doorBorder.position.set(0, cY, 0.42);
  const doorPlug = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.44, 0.12), ceramicMat);
  doorPlug.position.set(0, cY, 0.34);
  const handle = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.36, 12), steelMat);
  handle.position.set(0.36, cY, 0.60);
  const hArmTop = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.04, 0.08), navyMat);
  hArmTop.position.set(0.36, cY + 0.14, 0.56);
  const hArmBot = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.04, 0.08), navyMat);
  hArmBot.position.set(0.36, cY - 0.14, 0.56);
  const warnPlate = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.08, 0.016), warningAmber);
  warnPlate.position.set(-0.20, cY + 0.22, 0.556);
  doorGroup.add(doorOuter, doorBorder, doorPlug, handle, hArmTop, hArmBot, warnPlate);
  registerInstrumentPart(root, doorGroup, partsMeta.mf_insulated_door, handles);

  // 4. PORCELAIN CRUCIBLES & SiC HEARTH PLATE (+X, +Z)
  const crucGroup = new THREE.Group();
  const hearth = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.036, 0.44), slateMat);
  hearth.position.set(0, cY - 0.22, 0.06);
  [-0.16, 0.0, 0.16].forEach((cx) => {
    const cup = new THREE.Mesh(new THREE.CylinderGeometry(0.062, 0.042, 0.10, 16), porcelainMat);
    cup.position.set(cx, cY - 0.15, 0.08);
    const lid = new THREE.Mesh(new THREE.CylinderGeometry(0.066, 0.066, 0.018, 16), porcelainMat);
    lid.position.set(cx, cY - 0.092, 0.08);
    crucGroup.add(cup, lid);
  });
  crucGroup.add(hearth);
  registerInstrumentPart(root, crucGroup, partsMeta.mf_crucibles_hearth, handles);

  // 5. EXHAUST CHIMNEY & TYPE K/S THERMOCOUPLE (-X, +Y)
  const flueGroup = new THREE.Group();
  const chimneyBase = new THREE.Mesh(new THREE.CylinderGeometry(0.10, 0.12, 0.05, 16), slateMat);
  chimneyBase.position.set(0, footH + 1.24, -0.18);
  const chimneyPipe = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.072, 0.28, 16), steelMat);
  chimneyPipe.position.set(0, footH + 1.38, -0.18);
  const thermocouple = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.016, 0.36, 10), steelMat);
  thermocouple.rotation.x = Math.PI / 2;
  thermocouple.position.set(0.20, footH + 0.88, -0.44);
  const tcHead = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.07, 12), warningAmber);
  tcHead.rotation.x = Math.PI / 2;
  tcHead.position.set(0.20, footH + 0.88, -0.60);
  flueGroup.add(chimneyBase, chimneyPipe, thermocouple, tcHead);
  registerInstrumentPart(root, flueGroup, partsMeta.mf_chimney_thermocouple, handles);

  // 6. BOTTOM PID CONTROLLER & THERMAL CUTOUT (+X, +Z)
  const pidGroup = new THREE.Group();
  const pidPanel = new THREE.Mesh(new THREE.BoxGeometry(0.96, 0.22, 0.05), slateMat);
  pidPanel.position.set(0, footH + 0.15, 0.49);
  const pidScreen = new THREE.Mesh(
    new THREE.PlaneGeometry(0.56, 0.165),
    new THREE.MeshBasicMaterial({ map: createPidScreenTexture() })
  );
  pidScreen.position.set(-0.14, footH + 0.15, 0.518);
  // Power rocker switch & safety thermal cutout dial
  const powerBtn = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.10, 0.03), warningAmber);
  powerBtn.position.set(0.36, footH + 0.15, 0.518);
  const dial = new THREE.Mesh(new THREE.CylinderGeometry(0.048, 0.052, 0.032, 16), steelMat);
  dial.rotation.x = Math.PI / 2;
  dial.position.set(0.23, footH + 0.15, 0.518);
  pidGroup.add(pidPanel, pidScreen, powerBtn, dial);
  registerInstrumentPart(root, pidGroup, partsMeta.mf_pid_controller, handles);

  root.updateMatrixWorld(true);
  const boundingBox = new THREE.Box3().setFromObject(root);
  const triangleCount = countObjectTriangles(root);

  return { root, parts: handles, source: 'procedural', triangleCount, boundingBox };
}
