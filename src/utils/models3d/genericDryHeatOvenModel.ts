import * as THREE from 'three';
import type {
  Instrument3DAssembly,
  Instrument3DCameraPreset,
  Instrument3DPartHandle,
  Instrument3DPartMetadata,
} from '../../types/instrument3DModel';
import { countObjectTriangles, registerInstrumentPart } from '../instrument3DGlbLoader';

export const partsMeta: Record<string, Instrument3DPartMetadata> = {
  dho_outer_chamber: {
    id: 'dho_outer_chamber',
    nameAr: 'الغلاف الخارجي العازل وحجرة الفولاذ المقاوم للصدأ الداخلية',
    nameEn: 'Insulated Outer Shell & Stainless Chamber',
    roleAr:
      'خزانة تعقيم رأسية سميكة الجدران بعزل حراري من الصوف المعدني وغرفة داخلية من الفولاذ غير القابل للصدأ لحماية المختبر من الحرارة العالية.',
    roleEn:
      'Thick-walled insulated vertical sterilizing cabinet lining a welded 304 stainless steel interior cavity rated up to 250 °C.',
    specsAr: 'عزل حراري سميك • حجرة من الفولاذ المقاوم للصدأ • حتى 250 °C',
    specsEn: 'Insulated Steel Shell • Stainless Interior • 250 °C Rated',
    accentHex: '#1E293B',
    explodeOffset: [0, 0, 0],
  },
  dho_door_latch: {
    id: 'dho_door_latch',
    nameAr: 'الباب الأمامي المعزول ومقبض القفل الميكانيكي',
    nameEn: 'Heavy Insulated Door & Latch',
    roleAr:
      'باب أمامي ثقيل مزود بحشية سيليكون عالية الحرارة ومقبض قفل ضاغط لمنع تسرب الهواء الساخن أثناء دورات إتلاف الذيفانات.',
    roleEn:
      'Heavy hinged insulated door sealed with high-temp silicone gasketing and a mechanical compression latch bar for tight thermal sealing.',
    specsAr: 'حشية سيليكون حرارية • قفل ميكانيكي • عزل حراري أمامي',
    specsEn: 'High-Temp Gasket • Compression Latch • Insulated Door',
    accentHex: '#334155',
    explodeOffset: [0, 0, 0.24],
  },
  dho_trays_vials: {
    id: 'dho_trays_vials',
    nameAr: 'الرفوف المثقّبة وقوارير الزجاج المعدّة لإتلاف الذيفانات',
    nameEn: 'Perforated Stainless Trays & Glass Vials',
    roleAr:
      'رفوف مثقبة من الفولاذ المقاوم للصدأ تسمح بتدفق الهواء الساخن بحرية حول قوارير وأواني الزجاج المعدّة لتعطيل الذيفانات الداخلية (Depyrogenation).',
    roleEn:
      'Perforated stainless steel wire shelves promoting uniform convective heating across racks of glass vials undergoing depyrogenation.',
    specsAr: 'رفان مثقبان • قوارير زجاجية معقمة • دورة 250 °C / 30 min',
    specsEn: 'Perforated Trays • Glass Vials • Depyrogenation Load',
    accentHex: '#0D9488',
    explodeOffset: [-0.20, 0.02, 0.20],
  },
  dho_heaters_fan: {
    id: 'dho_heaters_fan',
    nameAr: 'ملفات التسخين ومروحة التدوير الهوائي القسري الخلفية',
    nameEn: 'Heating Elements & Hot-Air Circulation Fan',
    roleAr:
      'ملفات تسخين أنبوبية خلفية ومروحة تدوير قسري عالية الكفاءة تضمن توزيعاً حرارياً متجانساً (±2 °C) داخل كامل الحجرة.',
    roleEn:
      'Rear tubular heating elements and forced-convection blower fan guaranteeing tight thermal uniformity throughout the chamber.',
    specsAr: 'تدوير هواء قسري • ملفات عالية التحمل • توهج حراري متجانس',
    specsEn: 'Forced-Air Fan • Tubular Heaters • Thermal Uniformity',
    accentHex: '#F59E0B',
    explodeOffset: [0.20, 0.06, -0.04],
  },
  dho_top_hepa: {
    id: 'dho_top_hepa',
    nameAr: 'وحدة التهوية العلوية ومرشح التبريد HEPA',
    nameEn: 'Top Exhaust Damper & HEPA Cooling Filter',
    roleAr:
      'مدخنة تهوية علوية بصمام خنق آلي ومرشح HEPA للتبريد النظيف لتجنب إعادة تلوث الزجاجيات بعد انتهاء دورة 250 °C.',
    roleEn:
      'Top exhaust damper vent paired with a high-temperature HEPA cooling filter preserving sterile Class A protection during cool-down.',
    specsAr: 'صمام تهوية علوي • فلتر HEPA تبريد • منع إعادة التلوث',
    specsEn: 'Exhaust Damper • HEPA Cooling Filter • Clean Cool-Down',
    accentHex: '#06B6D4',
    explodeOffset: [0, 0.20, 0],
  },
  dho_pid_controller: {
    id: 'dho_pid_controller',
    nameAr: 'لوحة التحكم PID ومسجل الحرارة',
    nameEn: 'PID Controller & Over-Temp Safety — 250 °C',
    roleAr:
      'متحكم PID رقمي مدمج مع حماية مستقلة ضد تجاوز الحرارة يعرض 250.0 °C وزمن الإتلاف وحالة التشغيل.',
    roleEn:
      'Digital PID controller and independent over-temperature limiter displaying live 250.0 °C setpoint, dwell timer, and heater state.',
    specsAr: '250.0 °C PID • حماية Over-Temp • مسجل بيانات حرارية',
    specsEn: '250.0 °C PID • Over-Temp Safety • Chart Log',
    accentHex: '#EA580C',
    explodeOffset: [0.16, 0.02, 0.20],
  },
};

export const cameraPreset: Instrument3DCameraPreset = {
  viewDirection: [1.80, 0.88, 3.10],
  fovDeg: 36,
  targetHeightFill: 0.67,
  usableHeightMarginFactor: 0.94,
  targetWidthFill: 0.84,
};

function createOvenScreenTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 480;
  canvas.height = 176;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#120a05';
    ctx.fillRect(0, 0, 480, 176);
    ctx.strokeStyle = '#f59e0b';
    ctx.lineWidth = 4;
    ctx.strokeRect(6, 6, 468, 164);

    ctx.fillStyle = '#94a3b8';
    ctx.font = 'bold 16px ui-monospace, monospace';
    ctx.fillText('DRY HEAT OVEN  •  DEPYROGENATION', 20, 34);

    ctx.fillStyle = '#fb923c';
    ctx.font = 'bold 58px ui-monospace, monospace';
    ctx.fillText('250.0°C', 20, 106);

    ctx.fillStyle = '#fbbf24';
    ctx.font = 'bold 24px ui-monospace, monospace';
    ctx.fillText('PID LOCK', 320, 96);

    ctx.fillStyle = '#34d399';
    ctx.font = 'bold 20px ui-monospace, monospace';
    ctx.fillText('● HOLD 00:30:00  •  HEPA OK', 20, 148);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

export function build(): Instrument3DAssembly {
  const root = new THREE.Group();
  root.name = 'generic_dry_heat_oven_procedural';
  const handles: Instrument3DPartHandle[] = [];

  const bodyWhite = new THREE.MeshStandardMaterial({ color: 0xe6edf4, roughness: 0.28, metalness: 0.28 });
  const navyMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.42, metalness: 0.34 });
  const slateMat = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.46, metalness: 0.40 });
  const steelMat = new THREE.MeshStandardMaterial({ color: 0xdbe3ec, roughness: 0.18, metalness: 0.88 });
  const amberMat = new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.30, metalness: 0.22 });
  const orangeMat = new THREE.MeshStandardMaterial({ color: 0xea580c, roughness: 0.32, metalness: 0.22 });
  const tealMat = new THREE.MeshStandardMaterial({ color: 0x0d9488, roughness: 0.28, metalness: 0.22 });
  const rubberMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.90 });

  // Soft warm thermal glow on back heater wall (NO Bloom)
  const warmGlowMat = new THREE.MeshStandardMaterial({
    color: 0xfb923c,
    emissive: 0xea580c,
    emissiveIntensity: 0.65,
    roughness: 0.4,
  });
  const glassMat = new THREE.MeshStandardMaterial({
    color: 0xdbeafe,
    transparent: true,
    opacity: 0.42,
    roughness: 0.08,
    depthWrite: false,
    side: THREE.DoubleSide,
  });

  const footH = 0.040;
  const cabW = 0.64;
  const cabH = 0.72;
  const cabD = 0.52;

  // 1. INSULATED OUTER SHELL & STAINLESS CHAMBER (FIXED)
  const shellGroup = new THREE.Group();
  [
    [-0.26, -0.20],
    [0.26, -0.20],
    [-0.26, 0.20],
    [0.26, 0.20],
  ].forEach(([fx, fz]) => {
    const f = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.044, footH, 14), rubberMat);
    f.position.set(fx, footH / 2, fz);
    shellGroup.add(f);
  });

  // Lower control plinth
  const plinth = new THREE.Mesh(new THREE.BoxGeometry(cabW, 0.16, cabD), navyMat);
  plinth.position.set(0, footH + 0.08, 0);
  // Outer insulated cabinet walls (open front cavity so racks & glow show cleanly when exploded)
  const topWall = new THREE.Mesh(new THREE.BoxGeometry(cabW, 0.06, cabD), bodyWhite);
  topWall.position.set(0, footH + 0.16 + cabH - 0.03, 0);
  const backWall = new THREE.Mesh(new THREE.BoxGeometry(cabW, cabH, 0.08), bodyWhite);
  backWall.position.set(0, footH + 0.16 + cabH / 2, -cabD / 2 + 0.04);
  const leftWall = new THREE.Mesh(new THREE.BoxGeometry(0.06, cabH, cabD), bodyWhite);
  leftWall.position.set(-cabW / 2 + 0.03, footH + 0.16 + cabH / 2, 0);
  const rightWall = leftWall.clone();
  rightWall.position.x = cabW / 2 - 0.03;

  // Stainless inner liner walls
  const innerFloor = new THREE.Mesh(new THREE.BoxGeometry(cabW - 0.12, 0.03, cabD - 0.10), steelMat);
  innerFloor.position.set(0, footH + 0.175, 0.02);
  // Amber/orange thermal warning stripe around perimeter
  const stripe = new THREE.Mesh(new THREE.BoxGeometry(cabW + 0.012, 0.026, cabD + 0.012), amberMat);
  stripe.position.set(0, footH + 0.165, 0);
  const topTrim = new THREE.Mesh(new THREE.BoxGeometry(cabW + 0.012, 0.020, cabD + 0.012), navyMat);
  topTrim.position.set(0, footH + 0.16 + cabH, 0);

  shellGroup.add(plinth, topWall, backWall, leftWall, rightWall, innerFloor, stripe, topTrim);
  registerInstrumentPart(root, shellGroup, partsMeta.dho_outer_chamber, handles);

  // 2. HEAVY INSULATED DOOR & LATCH (+Z)
  const doorGroup = new THREE.Group();
  const doorSlab = new THREE.Mesh(new THREE.BoxGeometry(cabW - 0.04, cabH - 0.06, 0.056), bodyWhite);
  doorSlab.position.set(0, footH + 0.16 + cabH / 2, cabD / 2 + 0.02);
  const doorFrame = new THREE.Mesh(new THREE.BoxGeometry(cabW - 0.02, cabH - 0.04, 0.022), navyMat);
  doorFrame.position.set(0, footH + 0.16 + cabH / 2, cabD / 2 - 0.008);
  const gasket = new THREE.Mesh(new THREE.BoxGeometry(cabW - 0.08, cabH - 0.10, 0.014), orangeMat);
  gasket.position.set(0, footH + 0.16 + cabH / 2, cabD / 2 - 0.016);
  // Mechanical compression latch handle
  const latchBar = new THREE.Mesh(new THREE.BoxGeometry(0.036, 0.24, 0.034), steelMat);
  latchBar.position.set(cabW / 2 - 0.08, footH + 0.16 + cabH / 2, cabD / 2 + 0.065);
  const badgeStrip = new THREE.Mesh(new THREE.BoxGeometry(0.30, 0.024, 0.016), amberMat);
  badgeStrip.position.set(0, footH + 0.16 + cabH - 0.12, cabD / 2 + 0.05);

  doorGroup.add(doorSlab, doorFrame, gasket, latchBar, badgeStrip);
  registerInstrumentPart(root, doorGroup, partsMeta.dho_door_latch, handles);

  // 3. PERFORATED STAINLESS TRAYS & GLASS VIALS (-X, +Z)
  const trayGroup = new THREE.Group();
  [footH + 0.34, footH + 0.56].forEach((ty) => {
    const tray = new THREE.Mesh(new THREE.BoxGeometry(cabW - 0.18, 0.016, cabD - 0.16), steelMat);
    tray.position.set(0, ty, 0.02);
    trayGroup.add(tray);
    // Row of clear glass vials ready for depyrogenation
    [-0.14, -0.05, 0.05, 0.14].forEach((vx) => {
      const vial = new THREE.Mesh(new THREE.CylinderGeometry(0.026, 0.026, 0.11, 14), glassMat);
      vial.position.set(vx, ty + 0.064, 0.02);
      const rim = new THREE.Mesh(new THREE.TorusGeometry(0.018, 0.004, 6, 14), tealMat);
      rim.rotation.x = Math.PI / 2;
      rim.position.set(vx, ty + 0.12, 0.02);
      trayGroup.add(vial, rim);
    });
  });
  registerInstrumentPart(root, trayGroup, partsMeta.dho_trays_vials, handles);

  // 4. HEATING ELEMENTS & HOT-AIR CIRCULATION FAN (+X, +Y)
  const heatGroup = new THREE.Group();
  const fanPlate = new THREE.Mesh(new THREE.BoxGeometry(cabW - 0.18, cabH - 0.18, 0.024), slateMat);
  fanPlate.position.set(0, footH + 0.16 + cabH / 2, -cabD / 2 + 0.105);
  const fanWheel = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.028, 18), steelMat);
  fanWheel.rotation.x = Math.PI / 2;
  fanWheel.position.set(0, footH + 0.16 + cabH / 2, -cabD / 2 + 0.125);
  // Subtle warm emissive heating loops (NO Bloom)
  [-0.16, 0.16].forEach((ox) => {
    const coil = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.44, 10), warmGlowMat);
    coil.position.set(ox, footH + 0.16 + cabH / 2, -cabD / 2 + 0.125);
    heatGroup.add(coil);
  });
  heatGroup.add(fanPlate, fanWheel);
  registerInstrumentPart(root, heatGroup, partsMeta.dho_heaters_fan, handles);

  // 5. TOP EXHAUST DAMPER & HEPA COOLING FILTER (+Y)
  const hepaGroup = new THREE.Group();
  const exhaustBase = new THREE.Mesh(new THREE.CylinderGeometry(0.072, 0.082, 0.09, 18), navyMat);
  exhaustBase.position.set(-0.12, footH + 0.16 + cabH + 0.045, -0.06);
  const hepaBox = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.09, 0.24), steelMat);
  hepaBox.position.set(0.12, footH + 0.16 + cabH + 0.045, -0.04);
  const hepaTrim = new THREE.Mesh(new THREE.BoxGeometry(0.248, 0.018, 0.248), tealMat);
  hepaTrim.position.set(0.12, footH + 0.16 + cabH + 0.085, -0.04);

  hepaGroup.add(exhaustBase, hepaBox, hepaTrim);
  registerInstrumentPart(root, hepaGroup, partsMeta.dho_top_hepa, handles);

  // 6. PID CONTROLLER & OVER-TEMP SAFETY — 250 °C (+X, +Z)
  const uiGroup = new THREE.Group();
  const scrPivot = new THREE.Group();
  scrPivot.position.set(0, footH + 0.085, cabD / 2 + 0.016);
  scrPivot.rotation.x = -0.18;
  const bezel = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.12, 0.024), navyMat);
  const lcd = new THREE.Mesh(new THREE.PlaneGeometry(0.34, 0.098), new THREE.MeshBasicMaterial({ map: createOvenScreenTexture() }));
  lcd.position.set(0, 0, 0.014);
  scrPivot.add(bezel, lcd);
  uiGroup.add(scrPivot);
  registerInstrumentPart(root, uiGroup, partsMeta.dho_pid_controller, handles);

  root.updateMatrixWorld(true);
  const boundingBox = new THREE.Box3().setFromObject(root);
  const triangleCount = countObjectTriangles(root);

  return { root, parts: handles, source: 'procedural', triangleCount, boundingBox };
}
