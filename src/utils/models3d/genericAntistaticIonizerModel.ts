import * as THREE from 'three';
import type {
  Instrument3DAssembly,
  Instrument3DCameraPreset,
  Instrument3DPartHandle,
  Instrument3DPartMetadata,
} from '../../types/instrument3DModel';
import { countObjectTriangles, registerInstrumentPart } from '../instrument3DGlbLoader';

export const partsMeta: Record<string, Instrument3DPartMetadata> = {
  ion_stand_base: {
    id: 'ion_stand_base',
    nameAr: 'قاعدة التثبيت الموزونة ومأخذ الطاقة',
    nameEn: 'Weighted Stand Base & Power Unit',
    roleAr:
      'قاعدة ثقيلة منخفضة الجاذبية تضمن ثبات المؤيّن بجانب الميزان التحليلي أو الميكروي دون اهتزازات، وتضم مأخذ الطاقة ومنفذ التزامن.',
    roleEn:
      'Heavy, low-center-of-gravity weighted stand anchoring the ionizer beside analytical or micro balances without wobble, housing power inputs.',
    specsAr: 'قاعدة موزونة مانعة للانزلاق • مأخذ طاقة DC • تصميم مدمج',
    specsEn: 'Weighted Non-Slip Base • DC Power Input • Compact Footprint',
    accentHex: '#64748B',
    explodeOffset: [0, 0, 0],
  },
  ion_articulated_neck: {
    id: 'ion_articulated_neck',
    nameAr: 'ذراع التوجيه المفصلية',
    nameEn: 'Articulated Positioning Neck/Bracket',
    roleAr:
      'ذراع منحنية قابلة للضبط تتيح توجيه رأس التأين بدقة نحو مدخل درع الهواء أو قارورة العينة لتحييد الشحنات الساكنة في ثوانٍ.',
    roleEn:
      'Ergonomic articulated arc arm enabling precise aiming of the ion stream directly at weighing vessels, powders, or draft-shield openings.',
    specsAr: 'ذراع قوسية مفصلية • تثبيت زاوية دقيق • مرور داخلي للكابلات',
    specsEn: 'Articulated Arc Arm • Angle Lock • Concealed Wiring',
    accentHex: '#1E293B',
    explodeOffset: [0, 0.50, -0.18],
  },
  ion_emitter_head: {
    id: 'ion_emitter_head',
    nameAr: 'رأس التأين وحجرة الأقطاب ثنائية القطب',
    nameEn: 'Emitter Head with Bipolar Discharge Electrodes',
    roleAr:
      'يحتضن إبرتين معدنيتين متقابلتين (موجبة وسالبة) تولّدان أيونات هوائية متوازنة تعادل الشحنات الاستاتيكية عن المساحيق والأواني البلاستيكية/الزجاجية.',
    roleEn:
      'Houses dual tungsten/titanium positive and negative needle electrodes generating balanced bipolar ions to neutralize static charges on powders and plastics.',
    specsAr: 'أقطاب ثنائية القطب (+/-) • توازن أيوني سريع • إبر تنغستن',
    specsEn: 'Bipolar (+/-) Electrodes • Fast Neutralization • Tungsten Tips',
    accentHex: '#0D9488',
    explodeOffset: [0, 0.36, 0.58],
  },
  ion_ac_driver_leds: {
    id: 'ion_ac_driver_leds',
    nameAr: 'وحدة المحول عالي التردد ولوحة مؤشر توازن الأيونات',
    nameEn: 'High-Frequency AC Driver & Status LED Bar',
    roleAr:
      'تولّد جهد تيار متردد عالي التردد متوازن وتعرض حالة الأيونات الموجبة والسالبة وحالة الاستعداد عبر مؤشرات LED واضحة.',
    roleEn:
      'Generates balanced high-frequency AC high voltage and shows live positive/negative ion balance and fault status via crisp LED bars.',
    specsAr: 'محول AC عالي التردد • مؤشر توازن الأيونات • تحكم تلقائي',
    specsEn: 'HF-AC HV Driver • Ion-Balance LEDs • Auto Feedback',
    accentHex: '#F59E0B',
    explodeOffset: [-0.56, 0.34, 0.08],
  },
  ion_ir_sensor_diffuser: {
    id: 'ion_ir_sensor_diffuser',
    nameAr: 'حساس الاقتراب الضوئي وفوهة توجيه الهواء الدقيقة',
    nameEn: 'IR Proximity Sensor & Airflow Diffuser Cap',
    roleAr:
      'يفعّل حساس الأشعة تحت الحمراء عملية التأين تلقائياً فور تقريب العينة، بينما توزّع الفوهة المثقّبة الأيونات بلطف دون إثارة تيارات هوائية تزعج الميزان.',
    roleEn:
      'IR proximity optics automatically trigger ionization when a sample approaches, while the diffuser cap delivers gentle turbulence-free ion flow.',
    specsAr: 'حساس IR تلقائي بدون لمس • فوهة توزيع هادئة • آمن للميزان',
    specsEn: 'Hands-Free IR Sensor • Low-Turbulence Cap • Balance Safe',
    accentHex: '#0EA5E9',
    explodeOffset: [0, 0.08, 0.84],
  },
};

export const cameraPreset: Instrument3DCameraPreset = {
  viewDirection: [1.98, 1.04, 2.75],
  fovDeg: 36,
  targetHeightFill: 0.66,
  usableHeightMarginFactor: 0.94,
  targetWidthFill: 0.86,
};

/**
 * Standalone lazy-loaded procedural 3D model for `generic_antistatic_ionizer`.
 * Sleek arc-arm desktop unit with prominent dual bipolar needle electrodes, ion-balance LEDs, and IR sensor cap.
 */
export function build(): Instrument3DAssembly {
  const root = new THREE.Group();
  root.name = 'generic_antistatic_ionizer_procedural';
  const handles: Instrument3DPartHandle[] = [];

  const bodyMat = new THREE.MeshStandardMaterial({ color: 0xeaf0f5, roughness: 0.36, metalness: 0.12 });
  const navyMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.44, metalness: 0.3 });
  const slateMat = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.48, metalness: 0.34 });
  const steelMat = new THREE.MeshStandardMaterial({ color: 0xd4dde8, roughness: 0.16, metalness: 0.94 });
  const tealMat = new THREE.MeshStandardMaterial({ color: 0x0d9488, roughness: 0.28, metalness: 0.24 });
  const amberMat = new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.28, metalness: 0.24 });
  const rubberMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.92 });
  const diffuserMat = new THREE.MeshStandardMaterial({
    color: 0xdbeafe,
    transparent: true,
    opacity: 0.34,
    roughness: 0.14,
    depthWrite: false,
    side: THREE.DoubleSide,
  });

  // 1. WEIGHTED STAND BASE & POWER UNIT (FIXED)
  const baseGroup = new THREE.Group();
  const footPad = new THREE.Mesh(new THREE.CylinderGeometry(0.46, 0.48, 0.04, 24), rubberMat);
  footPad.position.set(0, 0.02, -0.06);
  const baseDisk = new THREE.Mesh(new THREE.CylinderGeometry(0.44, 0.47, 0.13, 24), bodyMat);
  baseDisk.position.set(0, 0.105, -0.06);
  const baseRing = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.45, 0.028, 24), tealMat);
  baseRing.position.set(0, 0.125, -0.06);
  const powerPort = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.08, 0.10), navyMat);
  powerPort.position.set(0, 0.10, -0.50);
  baseGroup.add(footPad, baseDisk, baseRing, powerPort);
  registerInstrumentPart(root, baseGroup, partsMeta.ion_stand_base, handles);

  // 2. ARTICULATED POSITIONING ARC NECK (+Y, -Z)
  const neckGroup = new THREE.Group();
  const arcCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, 0.17, -0.24),
    new THREE.Vector3(0, 0.54, -0.36),
    new THREE.Vector3(0, 0.92, -0.18),
    new THREE.Vector3(0, 1.00, 0.08),
  ]);
  const arcArm = new THREE.Mesh(
    new THREE.TubeGeometry(arcCurve, 22, 0.068, 14, false),
    navyMat
  );
  const baseCollar = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.125, 0.08, 18), slateMat);
  baseCollar.position.set(0, 0.20, -0.24);
  const pivotJoint = new THREE.Mesh(new THREE.CylinderGeometry(0.082, 0.082, 0.18, 16), steelMat);
  pivotJoint.rotation.z = Math.PI / 2;
  pivotJoint.position.set(0, 1.00, 0.06);
  neckGroup.add(arcArm, baseCollar, pivotJoint);
  registerInstrumentPart(root, neckGroup, partsMeta.ion_articulated_neck, handles);

  // 3. EMITTER HEAD WITH BIPOLAR DISCHARGE ELECTRODES (+Z, +Y)
  const headGroup = new THREE.Group();
  const hY = 0.96;
  const hZ = 0.24;
  const headShell = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.28, 0.34), bodyMat);
  headShell.position.set(0, hY, hZ);
  const headAccent = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.036, 0.36), tealMat);
  headAccent.position.set(0, hY + 0.11, hZ);
  const recessedBay = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.18, 0.06), navyMat);
  recessedBay.position.set(0, hY - 0.01, hZ + 0.16);

  // Prominent dual bipolar electrodes (+ amber ring left, - cyan ring right)
  [-0.095, 0.095].forEach((xOff, i) => {
    const collar = new THREE.Mesh(
      new THREE.CylinderGeometry(0.042, 0.048, 0.04, 14),
      i === 0 ? amberMat : tealMat
    );
    collar.rotation.x = Math.PI / 2;
    collar.position.set(xOff, hY - 0.01, hZ + 0.19);
    const needle = new THREE.Mesh(
      new THREE.CylinderGeometry(0.004, 0.014, 0.11, 10),
      steelMat
    );
    needle.rotation.x = Math.PI / 2;
    needle.position.set(xOff, hY - 0.01, hZ + 0.25);
    headGroup.add(collar, needle);
  });
  headGroup.add(headShell, headAccent, recessedBay);
  registerInstrumentPart(root, headGroup, partsMeta.ion_emitter_head, handles);

  // 4. HIGH-FREQUENCY AC DRIVER & ION-BALANCE LED BAR (-X, +Y)
  const drvGroup = new THREE.Group();
  const drvBox = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.24, 0.28), slateMat);
  drvBox.position.set(-0.28, hY, hZ - 0.02);
  // 3 lightweight status LED bars (+, BAL OK, -) — NO Bloom
  [0xf59e0b, 0x10b981, 0x38bdf8].forEach((c, i) => {
    const led = new THREE.Mesh(
      new THREE.BoxGeometry(0.024, 0.048, 0.016),
      new THREE.MeshStandardMaterial({
        color: c,
        emissive: c,
        emissiveIntensity: 0.85,
        roughness: 0.2,
      })
    );
    led.position.set(-0.355, hY + 0.05 - i * 0.055, hZ + 0.04);
    drvGroup.add(led);
  });
  drvGroup.add(drvBox);
  registerInstrumentPart(root, drvGroup, partsMeta.ion_ac_driver_leds, handles);

  // 5. IR PROXIMITY SENSOR & AIRFLOW DIFFUSER CAP (+Z)
  const senGroup = new THREE.Group();
  const capRing = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.20, 0.065), diffuserMat);
  capRing.position.set(0, hY - 0.01, hZ + 0.26);
  const irEye = new THREE.Mesh(
    new THREE.CylinderGeometry(0.028, 0.028, 0.036, 14),
    new THREE.MeshStandardMaterial({ color: 0x090d16, emissive: 0x0ea5e9, emissiveIntensity: 0.55, roughness: 0.14 })
  );
  irEye.rotation.x = Math.PI / 2;
  irEye.position.set(0, hY + 0.05, hZ + 0.295);
  senGroup.add(capRing, irEye);
  registerInstrumentPart(root, senGroup, partsMeta.ion_ir_sensor_diffuser, handles);

  root.updateMatrixWorld(true);
  const boundingBox = new THREE.Box3().setFromObject(root);
  const triangleCount = countObjectTriangles(root);

  return { root, parts: handles, source: 'procedural', triangleCount, boundingBox };
}
