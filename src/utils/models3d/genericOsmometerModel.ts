import * as THREE from 'three';
import type {
  Instrument3DAssembly,
  Instrument3DCameraPreset,
  Instrument3DPartHandle,
  Instrument3DPartMetadata,
} from '../../types/instrument3DModel';
import { countObjectTriangles, registerInstrumentPart } from '../instrument3DGlbLoader';

export const partsMeta: Record<string, Instrument3DPartMetadata> = {
  osm_main_chassis: {
    id: 'osm_main_chassis',
    nameAr: 'الهيكل الرئيسي وفتحات تبريد وحدة Peltier',
    nameEn: 'Main Chassis & Cooling Louvers',
    roleAr:
      'هيكل مكتبي مدمج وقائم يضم مصدر الطاقة ومروحة التبريد وفتحات تهوية وحدة Peltier الكهروحرارية مع عمود حركة الرأس الرأسي.',
    roleEn:
      'Compact upright benchtop housing containing power electronics, heatsink louvers for the Peltier chiller, and the vertical head guide post.',
    specsAr: 'وحدة تبريد Peltier مدمجة • تهوية جانبية • قواعد تسوية',
    specsEn: 'Integrated Peltier Louvers • Upright Chassis • Guide Column',
    accentHex: '#1E293B',
    explodeOffset: [0, 0, 0],
  },
  osm_cooling_well: {
    id: 'osm_cooling_well',
    nameAr: 'بئر التبريد المعدني وحلقة العزل الحراري',
    nameEn: 'Thermoelectric Cooling Well & Insulation Ring',
    roleAr:
      'تجويف معدني غائر فائق التوصيل الحراري محاط بحلقة عزل سوداء لتبريد العينة بسرعة تحت نقطة التجمد (-7 °C) بدقة عالية.',
    roleEn:
      'Recessed high-conductivity metal cooling well surrounded by a black thermal insulation collar to supercool samples below freezing.',
    specsAr: 'تبريد حتى -7.0 °C • عزل حراري حلقي • استقرار ±0.01 °C',
    specsEn: 'Recessed Metal Well • Thermal Collar • Fast Supercooling',
    accentHex: '#0284C7',
    explodeOffset: [-0.20, 0.06, 0.16],
  },
  osm_sample_tube: {
    id: 'osm_sample_tube',
    nameAr: 'أنبوب العينة الميكروي وحامل العينة',
    nameEn: 'Micro-Sample Tube & Collar Adapter',
    roleAr:
      'أنبوب ميكروي شفاف بحجم 20–50 µL يثبت عبر طوق حامل فيروزى داخل بئر التبريد لتحقيق تلامس حراري متجانس حول العينة.',
    roleEn:
      'Clear 20–50 µL micro-sample tube seated in a teal collar adapter ensuring repeatable thermal coupling inside the cooling chamber.',
    specsAr: 'حجم 20–50 µL • طوق تثبيت دقيق • ملاءمة سريرية وصيدلانية',
    specsEn: '20–50 µL Micro-Tube • Teal Collar Adapter • Clear Wall',
    accentHex: '#38BDF8',
    explodeOffset: [0, 0.16, 0.22],
  },
  osm_operating_head: {
    id: 'osm_operating_head',
    nameAr: 'رأس التشغيل العمودي المنزلق',
    nameEn: 'Motorized Operating Head',
    roleAr:
      'رأس قياس آلي ينزلق عمودياً فوق بئر التبريد لإنزال مسبار الثرمستور وسلك التحفيز داخل العينة بدقة ميكانيكية عند بدء التحليل.',
    roleEn:
      'Motorized vertical head gliding down the rear stainless guide post to accurately position the probe and seeding wire inside the sample tube.',
    specsAr: 'حركة رأسية آلية • محاذاة ميكانيكية • عزل اهتزاز',
    specsEn: 'Motorized Vertical Slide • Precision Alignment • Low Vibration',
    accentHex: '#0D9488',
    explodeOffset: [0, 0.22, 0],
  },
  osm_probe_seeder: {
    id: 'osm_probe_seeder',
    nameAr: 'مسبار الثرمستور الدقيق وسلك التحفيز/الرج الميكانيكي',
    nameEn: 'Thermistor Probe & Stir/Freeze Seeding Wire',
    roleAr:
      'ثرمستور حساس يرصد حرارة التبلور عند هضبة التجمد إلى جانب سلك التحفيز/الرج لإطلاق التبلور المتجانس بعد التبريد الفائق.',
    roleEn:
      'Fast-response thermistor bead monitoring the freezing plateau alongside a vibrating stir/freeze seeding wire that triggers crystallization.',
    specsAr: 'استجابة حرارية سريعة • تحفيز تبلور آلي • دقة 1 mOsm/kg',
    specsEn: 'Precision Thermistor • Freeze Seeding Wire • ±2 mOsm/kg',
    accentHex: '#06B6D4',
    explodeOffset: [0.20, 0.16, 0.06],
  },
  osm_touchscreen: {
    id: 'osm_touchscreen',
    nameAr: 'شاشة العرض الأمامية المائلة ولوحة التحكم',
    nameEn: 'Sloped Touchscreen — mOsm/kg',
    roleAr:
      'لوحة أمامية رقمية مائلة تعرض الأسمولية المباشرة (290 mOsm/kg) وانخفاض نقطة التجمد (-0.538 °C) وحالة التبلور.',
    roleEn:
      'Angled front touchscreen presenting osmolality directly (290 mOsm/kg), freezing-point depression (-0.538 °C), and run status.',
    specsAr: '290 mOsm/kg • USP <785> • معايرة متعددة النقاط',
    specsEn: '290 mOsm/kg • USP <785> • Multi-Point Calibration',
    accentHex: '#0EA5E9',
    explodeOffset: [0.06, 0.04, 0.24],
  },
};

export const cameraPreset: Instrument3DCameraPreset = {
  viewDirection: [1.80, 0.90, 3.05],
  fovDeg: 36,
  targetHeightFill: 0.67,
  usableHeightMarginFactor: 0.94,
  targetWidthFill: 0.85,
};

function createOsmometerScreenTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#07131e';
    ctx.fillRect(0, 0, 512, 256);

    ctx.strokeStyle = '#06b6d4';
    ctx.lineWidth = 5;
    ctx.strokeRect(8, 8, 496, 240);

    ctx.fillStyle = '#0d9488';
    ctx.fillRect(18, 18, 476, 36);
    ctx.fillStyle = '#f8fafc';
    ctx.font = 'bold 17px ui-monospace, monospace';
    ctx.fillText('MICRO-OSMOMETER  •  FREEZING POINT', 28, 42);

    ctx.fillStyle = '#38bdf8';
    ctx.font = 'bold 84px ui-monospace, monospace';
    ctx.fillText('290', 30, 136);
    ctx.fillStyle = '#2dd4bf';
    ctx.font = 'bold 34px ui-monospace, monospace';
    ctx.fillText('mOsm/kg', 238, 128);

    ctx.fillStyle = '#1e293b';
    ctx.fillRect(28, 158, 456, 52);
    ctx.fillStyle = '#7dd3fc';
    ctx.font = 'bold 26px ui-monospace, monospace';
    ctx.fillText('FP: -0.538 °C', 44, 193);
    ctx.fillStyle = '#34d399';
    ctx.font = 'bold 20px ui-monospace, monospace';
    ctx.fillText('● PLATEAU LOCK', 282, 192);

    ctx.fillStyle = '#94a3b8';
    ctx.font = 'bold 15px ui-monospace, monospace';
    ctx.fillText('SAMPLE: 20 µL   •   USP <785>', 30, 232);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  return tex;
}

export function build(): Instrument3DAssembly {
  const root = new THREE.Group();
  root.name = 'generic_osmometer_procedural';
  const handles: Instrument3DPartHandle[] = [];

  const bodyWhite = new THREE.MeshStandardMaterial({ color: 0xeaf0f6, roughness: 0.28, metalness: 0.20 });
  const navyMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.42, metalness: 0.34 });
  const slateMat = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.48, metalness: 0.40 });
  const steelMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.16, metalness: 0.92 });
  const tealMat = new THREE.MeshStandardMaterial({ color: 0x0d9488, roughness: 0.28, metalness: 0.22 });
  const iceBlueMat = new THREE.MeshStandardMaterial({ color: 0x38bdf8, roughness: 0.22, metalness: 0.25 });
  const rubberMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.90 });
  const glassMat = new THREE.MeshStandardMaterial({
    color: 0xdbeafe,
    transparent: true,
    opacity: 0.42,
    roughness: 0.08,
    depthWrite: false,
    side: THREE.DoubleSide,
  });
  const sampleFluidMat = new THREE.MeshStandardMaterial({
    color: 0x7dd3fc,
    transparent: true,
    opacity: 0.58,
    roughness: 0.12,
    depthWrite: false,
  });

  const footH = 0.036;
  const baseH = 0.40;
  const deckY = footH + baseH; // 0.436

  // 1. MAIN CHASSIS & COOLING LOUVERS (FIXED)
  const chassisGroup = new THREE.Group();
  [
    [-0.24, -0.22],
    [0.24, -0.22],
    [-0.24, 0.22],
    [0.24, 0.22],
  ].forEach(([fx, fz]) => {
    const pad = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.044, footH, 14), rubberMat);
    pad.position.set(fx, footH / 2, fz);
    chassisGroup.add(pad);
  });

  const lowerSkirt = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.14, 0.56), navyMat);
  lowerSkirt.position.set(0, footH + 0.07, 0);
  const mainBody = new THREE.Mesh(new THREE.BoxGeometry(0.60, 0.26, 0.54), bodyWhite);
  mainBody.position.set(0, footH + 0.27, 0);
  const deckCap = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.034, 0.56), slateMat);
  deckCap.position.set(0, deckY - 0.014, 0);
  const iceBand = new THREE.Mesh(new THREE.BoxGeometry(0.626, 0.020, 0.566), iceBlueMat);
  iceBand.position.set(0, footH + 0.145, 0);

  // Side Peltier heatsink cooling louvers
  for (let i = 0; i < 5; i++) {
    const slotL = new THREE.Mesh(new THREE.BoxGeometry(0.012, 0.016, 0.30), slateMat);
    slotL.position.set(-0.304, footH + 0.19 + i * 0.038, -0.02);
    const slotR = slotL.clone();
    slotR.position.x = 0.304;
    chassisGroup.add(slotL, slotR);
  }

  // Rear vertical stainless slide column for operating head
  const colMount = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.06, 0.14), navyMat);
  colMount.position.set(0.08, deckY + 0.03, -0.17);
  const guideRail = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.024, 0.42, 16), steelMat);
  guideRail.position.set(0.08, deckY + 0.24, -0.17);
  const guideTop = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.032, 0.024, 16), tealMat);
  guideTop.position.set(0.08, deckY + 0.455, -0.17);

  // Recessed side spare-tube rack tray
  const rackTray = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.022, 0.22), navyMat);
  rackTray.position.set(-0.18, deckY + 0.012, -0.08);
  [-0.06, 0.0, 0.06].forEach((rz) => {
    const hole = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.026, 12), slateMat);
    hole.position.set(-0.18, deckY + 0.016, -0.08 + rz);
    chassisGroup.add(hole);
  });

  chassisGroup.add(lowerSkirt, mainBody, deckCap, iceBand, colMount, guideRail, guideTop, rackTray);
  registerInstrumentPart(root, chassisGroup, partsMeta.osm_main_chassis, handles);

  // 2. THERMOELECTRIC COOLING WELL & INSULATION RING (-X, +Z)
  const wellGroup = new THREE.Group();
  const wellX = 0.08;
  const wellZ = 0.04;
  const insulRing = new THREE.Mesh(new THREE.TorusGeometry(0.092, 0.018, 10, 24), rubberMat);
  insulRing.rotation.x = Math.PI / 2;
  insulRing.position.set(wellX, deckY + 0.018, wellZ);
  const wellBezel = new THREE.Mesh(new THREE.CylinderGeometry(0.095, 0.106, 0.044, 24), steelMat);
  wellBezel.position.set(wellX, deckY + 0.008, wellZ);
  const wellCavity = new THREE.Mesh(new THREE.CylinderGeometry(0.056, 0.054, 0.052, 20), navyMat);
  wellCavity.position.set(wellX, deckY + 0.006, wellZ);
  const frostRing = new THREE.Mesh(new THREE.TorusGeometry(0.060, 0.006, 8, 22), iceBlueMat);
  frostRing.rotation.x = Math.PI / 2;
  frostRing.position.set(wellX, deckY + 0.032, wellZ);

  wellGroup.add(insulRing, wellBezel, wellCavity, frostRing);
  registerInstrumentPart(root, wellGroup, partsMeta.osm_cooling_well, handles);

  // 3. MICRO-SAMPLE TUBE & COLLAR ADAPTER (+Z, +Y)
  const tubeGroup = new THREE.Group();
  const tBaseY = deckY + 0.018;
  const sampleTube = new THREE.Mesh(new THREE.CylinderGeometry(0.026, 0.022, 0.14, 18), glassMat);
  sampleTube.position.set(wellX, tBaseY + 0.07, wellZ);
  const sampleRoundBottom = new THREE.Mesh(
    new THREE.SphereGeometry(0.022, 16, 10, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2),
    glassMat
  );
  sampleRoundBottom.position.set(wellX, tBaseY + 0.006, wellZ);
  const microFluid = new THREE.Mesh(new THREE.CylinderGeometry(0.019, 0.017, 0.048, 16), sampleFluidMat);
  microFluid.position.set(wellX, tBaseY + 0.032, wellZ);
  const collarAdapter = new THREE.Mesh(new THREE.CylinderGeometry(0.044, 0.038, 0.026, 18), tealMat);
  collarAdapter.position.set(wellX, tBaseY + 0.118, wellZ);
  const rimLip = new THREE.Mesh(new THREE.TorusGeometry(0.026, 0.004, 6, 18), iceBlueMat);
  rimLip.rotation.x = Math.PI / 2;
  rimLip.position.set(wellX, tBaseY + 0.14, wellZ);

  tubeGroup.add(sampleTube, sampleRoundBottom, microFluid, collarAdapter, rimLip);
  registerInstrumentPart(root, tubeGroup, partsMeta.osm_sample_tube, handles);

  // 4. MOTORIZED OPERATING HEAD (+Y)
  const headGroup = new THREE.Group();
  const headY = deckY + 0.34;
  const carriage = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.13, 0.11), navyMat);
  carriage.position.set(wellX, headY, -0.17);
  const headBody = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.13, 0.28), bodyWhite);
  headBody.position.set(wellX, headY, -0.02);
  const headCap = new THREE.Mesh(new THREE.BoxGeometry(0.188, 0.028, 0.288), navyMat);
  headCap.position.set(wellX, headY + 0.072, -0.02);
  const headTrim = new THREE.Mesh(new THREE.BoxGeometry(0.184, 0.018, 0.284), tealMat);
  headTrim.position.set(wellX, headY - 0.048, -0.02);
  // Lower probe shroud ring
  const shroud = new THREE.Mesh(new THREE.CylinderGeometry(0.042, 0.036, 0.046, 16), steelMat);
  shroud.position.set(wellX, headY - 0.088, wellZ);

  headGroup.add(carriage, headBody, headCap, headTrim, shroud);
  registerInstrumentPart(root, headGroup, partsMeta.osm_operating_head, handles);

  // 5. THERMISTOR PROBE & STIR/FREEZE SEEDING WIRE (+X, +Y)
  const probeGroup = new THREE.Group();
  const probeStem = new THREE.Mesh(new THREE.CylinderGeometry(0.006, 0.005, 0.19, 10), steelMat);
  probeStem.position.set(wellX, headY - 0.18, wellZ);
  const thermistorBead = new THREE.Mesh(new THREE.SphereGeometry(0.0085, 10, 8), iceBlueMat);
  thermistorBead.position.set(wellX, headY - 0.275, wellZ);

  // Vibrating stir/freeze seeding wire next to probe
  const wireCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(wellX + 0.014, headY - 0.09, wellZ),
    new THREE.Vector3(wellX + 0.016, headY - 0.17, wellZ + 0.006),
    new THREE.Vector3(wellX + 0.011, headY - 0.23, wellZ - 0.004),
    new THREE.Vector3(wellX + 0.012, headY - 0.268, wellZ),
  ]);
  const seedingWire = new THREE.Mesh(new THREE.TubeGeometry(wireCurve, 18, 0.0035, 6, false), tealMat);

  probeGroup.add(probeStem, thermistorBead, seedingWire);
  registerInstrumentPart(root, probeGroup, partsMeta.osm_probe_seeder, handles);

  // 6. SLOPED TOUCHSCREEN — mOsm/kg (+X, +Z)
  const uiGroup = new THREE.Group();
  const scrPivot = new THREE.Group();
  scrPivot.position.set(0, footH + 0.22, 0.295);
  scrPivot.rotation.x = -0.30;
  const bezel = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.24, 0.032), navyMat);
  const trim = new THREE.Mesh(new THREE.BoxGeometry(0.47, 0.016, 0.038), iceBlueMat);
  trim.position.set(0, -0.12, 0);
  const lcd = new THREE.Mesh(
    new THREE.PlaneGeometry(0.40, 0.195),
    new THREE.MeshBasicMaterial({ map: createOsmometerScreenTexture() })
  );
  lcd.position.set(0, 0.004, 0.018);
  scrPivot.add(bezel, trim, lcd);
  uiGroup.add(scrPivot);
  registerInstrumentPart(root, uiGroup, partsMeta.osm_touchscreen, handles);

  root.updateMatrixWorld(true);
  const boundingBox = new THREE.Box3().setFromObject(root);
  const triangleCount = countObjectTriangles(root);

  return { root, parts: handles, source: 'procedural', triangleCount, boundingBox };
}
