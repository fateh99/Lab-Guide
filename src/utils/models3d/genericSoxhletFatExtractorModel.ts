import * as THREE from 'three';
import type {
  Instrument3DAssembly,
  Instrument3DCameraPreset,
  Instrument3DPartHandle,
  Instrument3DPartMetadata,
} from '../../types/instrument3DModel';
import { countObjectTriangles, registerInstrumentPart } from '../instrument3DGlbLoader';

export const partsMeta: Record<string, Instrument3DPartMetadata> = {
  sx_vertical_frame: {
    id: 'sx_vertical_frame',
    nameAr: 'الهيكل العمودي الحامل ووحدة التحكم الجانبية',
    nameEn: 'Main Vertical Frame & Control Panel',
    roleAr:
      'يحمل ست وحدات استخلاص متوازية ضمن برج مدمج ويضم لوحة التحكم الجانبية لضبط درجات حرارة الغليان وأزمنة الاستخلاص والشطف.',
    roleEn:
      'Rigid 6-position vertical gantry supporting aligned extraction columns alongside the digital side controller for boiling and rinsing programs.',
    specsAr: 'حامل 6 مواقع • شاشة برمجة مراحل • هيكل مقاوم للمذيبات',
    specsEn: '6-Position Gantry • Multi-Step Timer • Solvent-Resistant Frame',
    accentHex: '#1E293B',
    explodeOffset: [0, 0, 0],
  },
  sx_hotplate_lift: {
    id: 'sx_hotplate_lift',
    nameAr: 'صفيحة التسخين السفلية وآلية الرفع',
    nameEn: 'Lower Hotplate Block & Lift Rail',
    roleAr:
      'تُسخّن كؤوس المذيب الستة بتجانس حراري عبر صفيحة محمية وتُرفع وتُخفض ميكانيكياً لفصل الكؤوس بسهولة بعد نهاية الدورة.',
    roleEn:
      'Delivers uniform conductive heating across all six cup wells on a quick-lift rail for effortless solvent vessel placement and removal.',
    specsAr: 'تسخين 6 مناطق حتى 260 °C • رافعة يدوية/آلية • حماية حرارية',
    specsEn: '6-Zone Hotplate • 260 °C Max • Quick-Release Lift Rail',
    accentHex: '#F97316',
    explodeOffset: [0, 0.02, 0.36],
  },
  sx_extraction_cups: {
    id: 'sx_extraction_cups',
    nameAr: 'كؤوس الاستخلاص الستة ومذيب العينة',
    nameEn: '6 Solvent Extraction Cups / Beakers',
    roleAr:
      'تستقبل المذيب العضوي (مثل الهكسان أو الإيثر البترولي) وتحتفظ بالدهون المستخلصة بعد تبخر المذيب في مرحلة الاسترجاع.',
    roleEn:
      'Hold organic extraction solvents (e.g., petroleum ether or hexane) and collect the concentrated fat residue following solvent recovery.',
    specsAr: '6 كؤوس قياسية • حلقات إحكام Viton • مقاومة للمذيبات',
    specsEn: '6 Matched Cups • Viton Sealing Rings • Solvent-Grade',
    accentHex: '#F59E0B',
    explodeOffset: [0, 0.08, 0.56],
  },
  sx_chambers_thimbles: {
    id: 'sx_chambers_thimbles',
    nameAr: 'غرف الاستخلاص الزجاجية وكشتبانات السليلوز',
    nameEn: '6 Glass Extraction Chambers & Cellulose Thimbles',
    roleAr:
      'يُغمر كل كشتبان سليلوزي يحوي العينة داخل المذيب الساخن ثم يُرفع للشطف بتقطر المذيب النقي من المكثف وفق طريقة راندال.',
    roleEn:
      'Borosilicate sleeves housing porous white cellulose thimbles that immerse in boiling solvent and transition upward for reflux rinsing.',
    specsAr: '6 غرف بوروسيليكات • كشتبانات سليلوز • غمر وشطف سريع',
    specsEn: '6 Borosilicate Chambers • Cellulose Thimbles • Immersion/Rinse',
    accentHex: '#38BDF8',
    explodeOffset: [0, 0.24, 0.42],
  },
  sx_condensers_manifold: {
    id: 'sx_condensers_manifold',
    nameAr: 'عارضة المكثفات الزجاجية الستة وأنابيب التبريد',
    nameEn: '6 Overhead Reflux Condensers & Cooling Manifold',
    roleAr:
      'تبرّد أبخرة المذيب الصاعدة وتعيد تكثيفها نحو غرف الاستخلاص عبر شبكة ماء تبريد مشتركة تحافظ على كفاءة الاسترجاع.',
    roleEn:
      'Condenses rising solvent vapors back to liquid via six parallel water-cooled coils plumbed to a single balanced top manifold.',
    specsAr: '6 مكثفات متوازية • عارضة تبريد مشتركة • استرداد > 80%',
    specsEn: '6 Parallel Condensers • Shared Cooling Bar • > 80% Recovery',
    accentHex: '#0D9488',
    explodeOffset: [0, 0.44, 0.02],
  },
  sx_recovery_valves: {
    id: 'sx_recovery_valves',
    nameAr: 'شريط صمامات استرجاع المذيب',
    nameEn: 'Solvent Recovery Valve Bar',
    roleAr:
      'يوجّه المذيب المكثف إما للرجوع إلى العينة أثناء الغليان أو للتجميع في خزان الاسترجاع عند انتهاء الاستخلاص لكل عمود.',
    roleEn:
      'Individual rotary stopcocks switch each column smoothly between reflux rinsing and sealed solvent collection recovery.',
    specsAr: '6 صمامات PTFE مستقلة • مقبض سريع • تقليل انبعاث الأبخرة',
    specsEn: '6 Independent PTFE Valves • Quick Toggle • Closed Recovery',
    accentHex: '#14B8A6',
    explodeOffset: [0.34, 0.26, 0.28],
  },
};

export const cameraPreset: Instrument3DCameraPreset = {
  viewDirection: [1.55, 0.94, 3.15],
  fovDeg: 36,
  targetHeightFill: 0.66,
  usableHeightMarginFactor: 0.94,
  targetWidthFill: 0.88,
};

function createSoxhletScreenTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 320;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#07131e';
    ctx.fillRect(0, 0, 256, 320);
    ctx.strokeStyle = '#14b8a6';
    ctx.lineWidth = 5;
    ctx.strokeRect(6, 6, 244, 308);
    ctx.fillStyle = '#14b8a6';
    ctx.fillRect(14, 14, 228, 36);
    ctx.fillStyle = '#f8fafc';
    ctx.font = 'bold 17px ui-monospace, monospace';
    ctx.fillText('SOXHLET 6-POS', 26, 38);

    ctx.fillStyle = '#fbbf24';
    ctx.font = 'bold 46px ui-monospace, monospace';
    ctx.fillText('140°C', 28, 114);
    ctx.fillStyle = '#38bdf8';
    ctx.font = 'bold 28px ui-monospace, monospace';
    ctx.fillText('RINSE 3/6', 28, 168);

    // 6-slot active indicator bars
    for (let i = 0; i < 6; i++) {
      ctx.fillStyle = i < 6 ? '#14b8a6' : '#334155';
      ctx.fillRect(26 + i * 34, 208, 24, 48);
    }

    ctx.fillStyle = '#cbd5e1';
    ctx.font = '600 16px ui-monospace, monospace';
    ctx.fillText('REC: 85% • 00:42', 24, 290);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  return tex;
}

export function build(): Instrument3DAssembly {
  const root = new THREE.Group();
  root.name = 'generic_soxhlet_fat_extractor_procedural';
  const handles: Instrument3DPartHandle[] = [];

  const bodyMat = new THREE.MeshStandardMaterial({ color: 0xe6edf4, roughness: 0.36, metalness: 0.14 });
  const navyMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.44, metalness: 0.3 });
  const slateMat = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.46, metalness: 0.38 });
  const steelMat = new THREE.MeshStandardMaterial({ color: 0xd4dde8, roughness: 0.2, metalness: 0.88 });
  const tealMat = new THREE.MeshStandardMaterial({ color: 0x0d9488, roughness: 0.3, metalness: 0.24 });
  const amberMat = new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.32, metalness: 0.24 });
  const thimbleMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.72, metalness: 0.02 });
  const rubberMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.92 });
  const glassMat = new THREE.MeshStandardMaterial({
    color: 0xdbeafe,
    transparent: true,
    opacity: 0.34,
    roughness: 0.08,
    depthWrite: false,
    side: THREE.DoubleSide,
  });
  const solventMat = new THREE.MeshStandardMaterial({
    color: 0xf59e0b,
    transparent: true,
    opacity: 0.42,
    roughness: 0.12,
    depthWrite: false,
  });

  // Compact horizontal spacing for 6 parallel columns so mobile portrait fits cleanly
  const colXs = [-0.625, -0.415, -0.205, 0.005, 0.215, 0.425];
  const footH = 0.04;

  // 1. MAIN VERTICAL FRAME & SIDE CONTROL PANEL (FIXED)
  const frame = new THREE.Group();
  const basePlate = new THREE.Mesh(new THREE.BoxGeometry(1.66, 0.08, 0.56), navyMat);
  basePlate.position.set(0.02, footH + 0.04, 0);
  [
    [-0.72, -0.20],
    [0.72, -0.20],
    [-0.72, 0.20],
    [0.72, 0.20],
  ].forEach(([fx, fz]) => {
    const f = new THREE.Mesh(new THREE.CylinderGeometry(0.048, 0.056, footH, 12), rubberMat);
    f.position.set(fx, footH / 2, fz);
    frame.add(f);
  });

  // Rear vertical support wall + top bridge header
  const backWall = new THREE.Mesh(new THREE.BoxGeometry(1.30, 1.18, 0.12), bodyMat);
  backWall.position.set(-0.10, footH + 0.67, -0.20);
  const topCap = new THREE.Mesh(new THREE.BoxGeometry(1.34, 0.06, 0.48), navyMat);
  topCap.position.set(-0.10, footH + 1.28, -0.02);
  const leftPillar = new THREE.Mesh(new THREE.BoxGeometry(0.08, 1.20, 0.24), slateMat);
  leftPillar.position.set(-0.74, footH + 0.68, -0.14);

  // Right-side digital control housing
  const ctrlBox = new THREE.Mesh(new THREE.BoxGeometry(0.28, 1.20, 0.48), navyMat);
  ctrlBox.position.set(0.69, footH + 0.68, -0.02);
  const ctrlTrim = new THREE.Mesh(new THREE.BoxGeometry(0.30, 0.04, 0.50), tealMat);
  ctrlTrim.position.set(0.69, footH + 1.28, -0.02);
  const screen = new THREE.Mesh(
    new THREE.PlaneGeometry(0.22, 0.29),
    new THREE.MeshBasicMaterial({ map: createSoxhletScreenTexture() })
  );
  screen.position.set(0.69, footH + 0.84, 0.223);

  frame.add(basePlate, backWall, topCap, leftPillar, ctrlBox, ctrlTrim, screen);
  registerInstrumentPart(root, frame, partsMeta.sx_vertical_frame, handles);

  // 2. LOWER HOTPLATE BLOCK & LIFT RAIL (+Z)
  const hotGroup = new THREE.Group();
  const hotBlock = new THREE.Mesh(new THREE.BoxGeometry(1.26, 0.10, 0.28), slateMat);
  hotBlock.position.set(-0.10, footH + 0.14, 0.06);
  const heatStrip = new THREE.Mesh(new THREE.BoxGeometry(1.28, 0.022, 0.29), amberMat);
  heatStrip.position.set(-0.10, footH + 0.19, 0.06);
  colXs.forEach((cx) => {
    const well = new THREE.Mesh(new THREE.CylinderGeometry(0.072, 0.074, 0.02, 16), navyMat);
    well.position.set(cx, footH + 0.20, 0.06);
    hotGroup.add(well);
  });
  // Lift handle on left end
  const liftLever = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, 0.22, 10), steelMat);
  liftLever.rotation.z = Math.PI / 2;
  liftLever.position.set(-0.78, footH + 0.15, 0.12);
  hotGroup.add(hotBlock, heatStrip, liftLever);
  registerInstrumentPart(root, hotGroup, partsMeta.sx_hotplate_lift, handles);

  // 3. 6 SOLVENT EXTRACTION CUPS (+Z)
  const cupsGroup = new THREE.Group();
  const cupGeo = new THREE.CylinderGeometry(0.064, 0.062, 0.20, 16);
  const solGeo = new THREE.CylinderGeometry(0.056, 0.056, 0.11, 14);
  const ringGeo = new THREE.TorusGeometry(0.065, 0.008, 6, 16);
  colXs.forEach((cx) => {
    const cup = new THREE.Mesh(cupGeo, glassMat);
    cup.position.set(cx, footH + 0.31, 0.06);
    const sol = new THREE.Mesh(solGeo, solventMat);
    sol.position.set(cx, footH + 0.27, 0.06);
    const ring = new THREE.Mesh(ringGeo, steelMat);
    ring.rotation.x = Math.PI / 2;
    ring.position.set(cx, footH + 0.41, 0.06);
    cupsGroup.add(cup, sol, ring);
  });
  registerInstrumentPart(root, cupsGroup, partsMeta.sx_extraction_cups, handles);

  // 4. 6 GLASS EXTRACTION CHAMBERS & WHITE CELLULOSE THIMBLES (+Y, +Z)
  const chamGroup = new THREE.Group();
  const chGeo = new THREE.CylinderGeometry(0.064, 0.064, 0.30, 16, 1, true);
  const thimGeo = new THREE.CylinderGeometry(0.04, 0.036, 0.19, 14);
  const collarGeo = new THREE.CylinderGeometry(0.072, 0.072, 0.036, 16);
  colXs.forEach((cx) => {
    const chamber = new THREE.Mesh(chGeo, glassMat);
    chamber.position.set(cx, footH + 0.57, 0.06);
    const thimble = new THREE.Mesh(thimGeo, thimbleMat);
    thimble.position.set(cx, footH + 0.54, 0.06);
    const collar = new THREE.Mesh(collarGeo, navyMat);
    collar.position.set(cx, footH + 0.72, 0.06);
    chamGroup.add(chamber, thimble, collar);
  });
  registerInstrumentPart(root, chamGroup, partsMeta.sx_chambers_thimbles, handles);

  // 5. 6 OVERHEAD REFLUX CONDENSERS & SHARED COOLING MANIFOLD (+Y)
  const condGroup = new THREE.Group();
  const manifold = new THREE.Mesh(new THREE.BoxGeometry(1.24, 0.05, 0.12), steelMat);
  manifold.position.set(-0.10, footH + 1.16, -0.02);
  const coolLine = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.016, 1.28, 10), tealMat);
  coolLine.rotation.z = Math.PI / 2;
  coolLine.position.set(-0.10, footH + 1.21, -0.02);

  const condGlassGeo = new THREE.CylinderGeometry(0.048, 0.048, 0.38, 14);
  const innerCoilGeo = new THREE.CylinderGeometry(0.022, 0.022, 0.30, 10);
  colXs.forEach((cx) => {
    const tube = new THREE.Mesh(condGlassGeo, glassMat);
    tube.position.set(cx, footH + 0.94, 0.06);
    const core = new THREE.Mesh(innerCoilGeo, steelMat);
    core.position.set(cx, footH + 0.94, 0.06);
    condGroup.add(tube, core);
  });
  condGroup.add(manifold, coolLine);
  registerInstrumentPart(root, condGroup, partsMeta.sx_condensers_manifold, handles);

  // 6. SOLVENT RECOVERY VALVE BAR (+X, +Y)
  const valveGroup = new THREE.Group();
  const valveBar = new THREE.Mesh(new THREE.BoxGeometry(1.24, 0.055, 0.07), slateMat);
  valveBar.position.set(-0.10, footH + 0.78, 0.14);
  const knobGeo = new THREE.CylinderGeometry(0.026, 0.026, 0.04, 12);
  colXs.forEach((cx) => {
    const knob = new THREE.Mesh(knobGeo, tealMat);
    knob.rotation.x = Math.PI / 2;
    knob.position.set(cx, footH + 0.78, 0.19);
    valveGroup.add(knob);
  });
  valveGroup.add(valveBar);
  registerInstrumentPart(root, valveGroup, partsMeta.sx_recovery_valves, handles);

  root.updateMatrixWorld(true);
  const boundingBox = new THREE.Box3().setFromObject(root);
  const triangleCount = countObjectTriangles(root);

  return { root, parts: handles, source: 'procedural', triangleCount, boundingBox };
}
