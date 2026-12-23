import * as THREE from 'three';
import type {
  Instrument3DAssembly,
  Instrument3DCameraPreset,
  Instrument3DPartHandle,
  Instrument3DPartMetadata,
} from '../../types/instrument3DModel';
import { countObjectTriangles, registerInstrumentPart } from '../instrument3DGlbLoader';

export const partsMeta: Record<string, Instrument3DPartMetadata> = {
  pc_cryo_chassis: {
    id: 'pc_cryo_chassis',
    nameAr: 'الهيكل المبرّد ووحدة التبريد ومشتت الحرارة',
    nameEn: 'Cryogenic Chassis & Cooling Block',
    roleAr:
      'يدمج وحدة تبريد عميقة (ضاغط أو بلتيير متعدد المراحل) مع فتحات تهوية ومشتتات حرارة جانبية لتبريد عينات الديزل والزيوت حتى -70 °C.',
    roleEn:
      'Integrates multi-stage cryo cooling electronics with side heat-rejection louvers achieving jacket temperatures down to -70 °C.',
    specsAr: 'تبريد حتى -70 °C • معايير D97 / D2500 / EN 116 • مشتت جانبي',
    specsEn: 'Down to -70 °C • ASTM D97 / D2500 / EN 116 • Cryo Heatsink',
    accentHex: '#0EA5E9',
    explodeOffset: [0, 0, 0],
  },
  pc_cooling_jacket: {
    id: 'pc_cooling_jacket',
    nameAr: 'سترة التبريد المعزولة وطوق الإحكام العلوي',
    nameEn: 'Insulated Cooling Jacket & Top Collar',
    roleAr:
      'تنقل البرودة بتجانس إلى وعاء الاختبار عبر جدار معدني معزول وطوق إحكام علوي يمنع تكثف الرطوبة وتشكّل الصقيع حول العينة.',
    roleEn:
      'Transfers uniform sub-zero cooling to the sample jar while the frosted top collar prevents condensation and ice buildup.',
    specsAr: 'عزل رغوي فائق • طوق مانع للتكثف • تبريد شعاعي متدرج',
    specsEn: 'High-Density Insulation • Frost-Seal Collar • Radial Jacket',
    accentHex: '#38BDF8',
    explodeOffset: [-0.42, 0.38, 0.04],
  },
  pc_glass_jar: {
    id: 'pc_glass_jar',
    nameAr: 'وعاء الاختبار الزجاجي مع عينة الوقود',
    nameEn: 'Glass Test Jar & Hydrocarbon Sample',
    roleAr:
      'يحتضن عينة الوقود الكهرمانية أو زيت التزييت داخل أنبوب زجاجي شفاف ذي خط تعبئة قياسي لملاحظة بداية تشكّل بلورات الشمع أو فقدان السيولة.',
    roleEn:
      'Holds the amber diesel or lubricant sample inside a clear calibrated borosilicate jar to detect wax crystallization and flow loss.',
    specsAr: 'زجاج بوروسيليكات شفاف • خط تعبئة 54 مم • عينة هيدروكربون',
    specsEn: 'Clear Borosilicate Jar • Calibrated Fill Ring • Fuel Sample',
    accentHex: '#F59E0B',
    explodeOffset: [0.06, 0.34, 0.48],
  },
  pc_sensor_head: {
    id: 'pc_sensor_head',
    nameAr: 'رأس الكشف البصري وحساس الحرارة المحوري',
    nameEn: 'Optical Cloud/Pour Sensor Head & Pt100 Probe',
    roleAr:
      'يرصد عبر حزمة ضوئية لحظة تغيّم العينة ببلورات الشمع (Cloud Point) ويكتشف تجمد السطح (Pour Point) بالتزامن مع قراءة Pt100 الغاطسة.',
    roleEn:
      'Detects initial wax haze (Cloud Point) and surface meniscus arrest (Pour Point) optically in sync with the coaxial Pt100 RTD probe.',
    specsAr: 'كشف بصري ثنائي • مسبار Pt100 محوري • إيقاف آلي عند التصلب',
    specsEn: 'Optical Detection • Coaxial Pt100 Probe • Auto Endpoint',
    accentHex: '#0D9488',
    explodeOffset: [0, 0.62, 0.04],
  },
  pc_cfpp_unit: {
    id: 'pc_cfpp_unit',
    nameAr: 'وحدة ماصة ومرشح CFPP والتفريغ الجانبية',
    nameEn: 'CFPP Vacuum Pipette & Filter Unit',
    roleAr:
      'تسحب العينة المبرّدة عبر شبكة ترشيح قياسية 45 µm تحت تفريغ مضبوط لتحديد نقطة انسداد المرشح البارد (CFPP) للديزل الشتوي.',
    roleEn:
      'Draws chilled diesel through a 45 µm brass wire-mesh screen under regulated vacuum to determine Cold Filter Plugging Point (CFPP).',
    specsAr: 'مرشح شبكة 45 µm • ماصة زجاجية • تفريغ قياسي 200 mmH₂O',
    specsEn: '45 µm Mesh Filter • Glass Pipette • Regulated Vacuum',
    accentHex: '#14B8A6',
    explodeOffset: [0.48, 0.34, 0.14],
  },
  pc_front_screen: {
    id: 'pc_front_screen',
    nameAr: 'لوحة التحكم الأمامية وشاشة الحرارة',
    nameEn: 'Front Cryo Touchscreen & Status Bar',
    roleAr:
      'تعرض درجة التبريد الفورية (مثل -24.0 °C) ومنحنى هبوط الحرارة وحالة كل اختبار (Cloud / Pour / CFPP) مع شريط حالة أزرق جليدي.',
    roleEn:
      'Displays live cryogenic temperature (-24.0 °C), cooling ramp curve, and automated Cloud/Pour/CFPP endpoints with an ice-blue status bar.',
    specsAr: 'شاشة لمس ملونة • قراءة -24.0 °C • تقارير PDF/LIMS',
    specsEn: 'Color Touchscreen • -24.0 °C Readout • Batch Logging',
    accentHex: '#0284C7',
    explodeOffset: [0, 0.04, 0.52],
  },
};

export const cameraPreset: Instrument3DCameraPreset = {
  viewDirection: [1.95, 1.18, 2.85],
  fovDeg: 36,
  targetHeightFill: 0.66,
  usableHeightMarginFactor: 0.94,
  targetWidthFill: 0.86,
};

function createCryoScreenTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 200;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#061524';
    ctx.fillRect(0, 0, 512, 200);
    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 4;
    ctx.strokeRect(8, 8, 496, 184);

    ctx.fillStyle = '#38bdf8';
    ctx.fillRect(18, 18, 12, 164);

    ctx.fillStyle = '#94a3b8';
    ctx.font = 'bold 20px ui-monospace, monospace';
    ctx.fillText('POUR / CLOUD / CFPP • CRYO', 44, 46);

    ctx.fillStyle = '#e0f2fe';
    ctx.font = 'bold 62px ui-monospace, monospace';
    ctx.fillText('-24.0 °C', 44, 120);

    ctx.fillStyle = '#2dd4bf';
    ctx.font = 'bold 24px ui-monospace, monospace';
    ctx.fillText('CFPP', 376, 114);

    ctx.fillStyle = '#bae6fd';
    ctx.font = '600 18px ui-monospace, monospace';
    ctx.fillText('CP -8°C  •  PP -27°C  •  VAC 200 mmH₂O', 44, 166);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  return tex;
}

export function build(): Instrument3DAssembly {
  const root = new THREE.Group();
  root.name = 'generic_pour_cloud_point_procedural';
  const handles: Instrument3DPartHandle[] = [];

  const bodyMat = new THREE.MeshStandardMaterial({ color: 0xeaf2f8, roughness: 0.34, metalness: 0.14 });
  const navyMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.44, metalness: 0.3 });
  const slateMat = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.46, metalness: 0.36 });
  const steelMat = new THREE.MeshStandardMaterial({ color: 0xd4dde8, roughness: 0.18, metalness: 0.9 });
  const iceMat = new THREE.MeshStandardMaterial({ color: 0x38bdf8, roughness: 0.28, metalness: 0.24 });
  const tealMat = new THREE.MeshStandardMaterial({ color: 0x0d9488, roughness: 0.3, metalness: 0.24 });
  const brassMat = new THREE.MeshStandardMaterial({ color: 0xd97706, roughness: 0.28, metalness: 0.72 });
  const rubberMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.92 });
  const glassMat = new THREE.MeshStandardMaterial({
    color: 0xdbeafe,
    transparent: true,
    opacity: 0.34,
    roughness: 0.08,
    depthWrite: false,
    side: THREE.DoubleSide,
  });
  const fuelMat = new THREE.MeshStandardMaterial({
    color: 0xf59e0b,
    transparent: true,
    opacity: 0.50,
    roughness: 0.14,
    depthWrite: false,
  });

  const footH = 0.04;

  // 1. CRYOGENIC CHASSIS & COOLING BLOCK (FIXED)
  const chassis = new THREE.Group();
  [
    [-0.50, -0.36],
    [0.50, -0.36],
    [-0.50, 0.36],
    [0.50, 0.36],
  ].forEach(([fx, fz]) => {
    const f = new THREE.Mesh(new THREE.CylinderGeometry(0.054, 0.062, footH, 12), rubberMat);
    f.position.set(fx, footH / 2, fz);
    chassis.add(f);
  });

  const mainBox = new THREE.Mesh(new THREE.BoxGeometry(1.22, 0.56, 0.92), bodyMat);
  mainBox.position.set(0, footH + 0.28, 0);
  const topDeck = new THREE.Mesh(new THREE.BoxGeometry(1.24, 0.05, 0.94), navyMat);
  topDeck.position.set(0, footH + 0.58, 0);
  const iceBand = new THREE.Mesh(new THREE.BoxGeometry(1.26, 0.036, 0.96), iceMat);
  iceBand.position.set(0, footH + 0.55, 0);
  const baseSkirt = new THREE.Mesh(new THREE.BoxGeometry(1.22, 0.08, 0.92), navyMat);
  baseSkirt.position.set(0, footH + 0.04, 0);

  // Side radiator louver fins for cryo heat rejection
  const louverGeo = new THREE.BoxGeometry(0.02, 0.03, 0.62);
  [-0.14, -0.06, 0.02, 0.10, 0.18].forEach((ly) => {
    const lL = new THREE.Mesh(louverGeo, slateMat);
    lL.position.set(-0.615, footH + 0.28 + ly, -0.04);
    const lR = new THREE.Mesh(louverGeo, slateMat);
    lR.position.set(0.615, footH + 0.28 + ly, -0.04);
    chassis.add(lL, lR);
  });

  chassis.add(mainBox, topDeck, iceBand, baseSkirt);
  registerInstrumentPart(root, chassis, partsMeta.pc_cryo_chassis, handles);

  // 2. INSULATED COOLING JACKET & TOP COLLAR (-X, +Y)
  const jacketGroup = new THREE.Group();
  const wx = -0.10;
  const wz = -0.04;
  const jacketOuter = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.25, 0.24, 24), slateMat);
  jacketOuter.position.set(wx, footH + 0.68, wz);
  const collar = new THREE.Mesh(new THREE.TorusGeometry(0.22, 0.03, 10, 26), iceMat);
  collar.rotation.x = Math.PI / 2;
  collar.position.set(wx, footH + 0.80, wz);
  const wellDark = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.06, 20), rubberMat);
  wellDark.position.set(wx, footH + 0.78, wz);
  jacketGroup.add(jacketOuter, collar, wellDark);
  registerInstrumentPart(root, jacketGroup, partsMeta.pc_cooling_jacket, handles);

  // 3. GLASS TEST JAR & HYDROCARBON SAMPLE (+Z, +Y)
  const jarGroup = new THREE.Group();
  const jar = new THREE.Mesh(new THREE.CylinderGeometry(0.10, 0.10, 0.34, 20, 1, true), glassMat);
  jar.position.set(wx, footH + 0.75, wz);
  const sample = new THREE.Mesh(new THREE.CylinderGeometry(0.092, 0.092, 0.20, 18), fuelMat);
  sample.position.set(wx, footH + 0.68, wz);
  const fillRing = new THREE.Mesh(new THREE.TorusGeometry(0.102, 0.008, 6, 20), iceMat);
  fillRing.rotation.x = Math.PI / 2;
  fillRing.position.set(wx, footH + 0.78, wz);
  jarGroup.add(jar, sample, fillRing);
  registerInstrumentPart(root, jarGroup, partsMeta.pc_glass_jar, handles);

  // 4. OPTICAL CLOUD/POUR SENSOR HEAD & Pt100 PROBE (+Y)
  const headGroup = new THREE.Group();
  const headBody = new THREE.Mesh(new THREE.CylinderGeometry(0.135, 0.145, 0.14, 20), navyMat);
  headBody.position.set(wx, footH + 0.94, wz);
  const headTrim = new THREE.Mesh(new THREE.TorusGeometry(0.138, 0.012, 8, 22), tealMat);
  headTrim.rotation.x = Math.PI / 2;
  headTrim.position.set(wx, footH + 0.98, wz);
  const probe = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.34, 10), steelMat);
  probe.position.set(wx, footH + 0.75, wz);
  const post = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.44, 10), steelMat);
  post.position.set(wx - 0.24, footH + 0.80, wz - 0.12);
  const arm = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.04, 0.07), slateMat);
  arm.position.set(wx - 0.12, footH + 0.96, wz - 0.06);
  headGroup.add(headBody, headTrim, probe, post, arm);
  registerInstrumentPart(root, headGroup, partsMeta.pc_sensor_head, handles);

  // 5. CFPP VACUUM PIPETTE & FILTER UNIT (+X, +Y)
  const cfppGroup = new THREE.Group();
  const px = 0.36;
  const pz = -0.02;
  const mountBlock = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.16, 0.22), slateMat);
  mountBlock.position.set(px, footH + 0.66, pz);
  const pipette = new THREE.Mesh(new THREE.CylinderGeometry(0.042, 0.042, 0.34, 14), glassMat);
  pipette.position.set(px, footH + 0.86, pz);
  const filterCap = new THREE.Mesh(new THREE.CylinderGeometry(0.048, 0.048, 0.05, 14), brassMat);
  filterCap.position.set(px, footH + 0.72, pz);
  const vacCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(px, footH + 1.03, pz),
    new THREE.Vector3(px + 0.14, footH + 1.08, pz - 0.08),
    new THREE.Vector3(px + 0.16, footH + 0.62, pz - 0.24),
  ]);
  const vacTube = new THREE.Mesh(new THREE.TubeGeometry(vacCurve, 14, 0.012, 8, false), iceMat);
  cfppGroup.add(mountBlock, pipette, filterCap, vacTube);
  registerInstrumentPart(root, cfppGroup, partsMeta.pc_cfpp_unit, handles);

  // 6. FRONT CRYO TOUCHSCREEN & STATUS BAR (+Z)
  const scrPivot = new THREE.Group();
  scrPivot.position.set(0, footH + 0.28, 0.48);
  scrPivot.rotation.x = -0.22;
  const scrFrame = new THREE.Mesh(new THREE.BoxGeometry(0.92, 0.32, 0.05), navyMat);
  const scrFace = new THREE.Mesh(
    new THREE.PlaneGeometry(0.76, 0.24),
    new THREE.MeshBasicMaterial({ map: createCryoScreenTexture() })
  );
  scrFace.position.set(0, 0.01, 0.028);
  const statusBar = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.022, 0.012), iceMat);
  statusBar.position.set(0, -0.13, 0.03);
  scrPivot.add(scrFrame, scrFace, statusBar);
  registerInstrumentPart(root, scrPivot, partsMeta.pc_front_screen, handles);

  root.updateMatrixWorld(true);
  const boundingBox = new THREE.Box3().setFromObject(root);
  const triangleCount = countObjectTriangles(root);

  return { root, parts: handles, source: 'procedural', triangleCount, boundingBox };
}
