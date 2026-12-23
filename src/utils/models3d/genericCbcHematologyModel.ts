import * as THREE from 'three';
import type {
  Instrument3DAssembly,
  Instrument3DCameraPreset,
  Instrument3DPartHandle,
  Instrument3DPartMetadata,
} from '../../types/instrument3DModel';
import { countObjectTriangles, registerInstrumentPart } from '../instrument3DGlbLoader';

export const partsMeta: Record<string, Instrument3DPartMetadata> = {
  cbc_chassis_pneumatic: {
    id: 'cbc_chassis_pneumatic',
    nameAr: 'الهيكل الرئيسي ووحدة الضغط والتصريف',
    nameEn: 'Main Chassis & Pneumatic Base',
    roleAr:
      'برج سريري مدمج يضم وحدة الضغط الهوائي والتصريف والإلكترونيات الأساسية مع خط تمييز عنّابي خاص بمختبر أمراض الدم.',
    roleEn:
      'Compact clinical tower housing the internal vacuum/pressure pneumatics, waste drainage base, and main analyzer electronics.',
    specsAr: 'هيكل أبيض/كحلي • لمسة عنّابية دموية • ضغط مدمج',
    specsEn: 'White/Navy Tower • Burgundy Trim • Pneumatic Base',
    accentHex: '#881337',
    explodeOffset: [0, 0, 0],
  },
  cbc_aspiration_edta: {
    id: 'cbc_aspiration_edta',
    nameAr: 'مسبار سحب العينات وحامل أنبوب EDTA',
    nameEn: 'Front Aspiration Needle & EDTA Tube Holder',
    roleAr:
      'حجرة سحب أمامية مفتوحة تحمل إبرة سحب معدنية عمودية مع حامل أنبوب دم EDTA بغطاء بنفسجي قياسي لمنع التجلط.',
    roleEn:
      'Open front sampling bay featuring a vertical stainless aspiration needle aligned over a purple-capped EDTA whole-blood tube holder.',
    specsAr: 'إبرة سحب عمودية • أنبوب EDTA بنفسجي',
    specsEn: 'Vertical Aspiration Needle • Purple-Top EDTA Tube',
    accentHex: '#7E22CE',
    explodeOffset: [0, 0.02, 0.22],
  },
  cbc_impedance_baths: {
    id: 'cbc_impedance_baths',
    nameAr: 'غرفتا العدّ بالمقاومة الكهربائية (RBC/PLT و WBC)',
    nameEn: 'Impedance RBC/PLT & WBC Counting Baths',
    roleAr:
      'حجرتا عدّ دقيقتان لقياس الكريات الحمراء والصفائح والبيضاء بمبدأ Coulter للمقاومة الكهربائية عبر فتحة مجهرية.',
    roleEn:
      'Twin microfluidic aperture baths measuring RBC/PLT and WBC counts via the electrical impedance (Coulter) principle.',
    specsAr: 'عدّ RBC / PLT / WBC • مبدأ المقاومة الكهربائية',
    specsEn: 'Dual Counting Baths • Coulter Impedance Aperture',
    accentHex: '#0D9488',
    explodeOffset: [-0.14, 0.16, 0.0],
  },
  cbc_flow_cell_laser: {
    id: 'cbc_flow_cell_laser',
    nameAr: 'وحدة خلية التدفق الليزرية لتفريق الكريات الخماسي',
    nameEn: 'Optical Flow Cell & Laser Scatter Module',
    roleAr:
      'خلية تدفق كوارتزية مع مصدر ليزر ومستشعرات تشتت ضوئي لتوليد التفريق الخماسي (Neut / Lymph / Mono / Eos / Baso).',
    roleEn:
      'Quartz sheath-flow cell paired with semiconductor laser and multi-angle scatter detectors driving 5-part leukocyte differentiation.',
    specsAr: 'خلية تدفق • تشتت ليزري متعدد الزوايا • 5-Part Diff',
    specsEn: 'Quartz Flow Cell • Laser Scatter • 5-Part Diff',
    accentHex: '#EF4444',
    explodeOffset: [0, 0.24, 0.0],
  },
  cbc_syringe_valves: {
    id: 'cbc_syringe_valves',
    nameAr: 'مضخات المحاقن وموزّع الصمامات',
    nameEn: 'Syringe Diluters & Solenoid Valve Manifold',
    roleAr:
      'محاقن تخفيف زجاجية دقيقة متصلة بكتلة صمامات ملف لولبي للتحكم الدقيق بجرعات الدم والكواشف بالميكروليتر.',
    roleEn:
      'Precision stepper-driven syringe diluters coupled to a solenoid valve block dispensing exact microliter blood and lyse aliquots.',
    specsAr: 'محاقن تخفيف • صمامات لولبية • دقة ميكروليتريّة',
    specsEn: 'Syringe Diluters • Solenoid Valve Block',
    accentHex: '#38BDF8',
    explodeOffset: [-0.16, 0.04, 0.18],
  },
  cbc_reagent_bottles: {
    id: 'cbc_reagent_bottles',
    nameAr: 'عبوات الكواشف الجانبية (Diluent / Lyse / Rinse)',
    nameEn: 'Diluent / Lyse / Rinse Reagent Bottles',
    roleAr:
      'عبوات كواشف جانبية مرمّزة لونياً (مخفّف Diluent، حالّ Lyse، وغسيل Rinse) متصلة مباشرة بدوائر التخفيف والغسيل الآلي.',
    roleEn:
      'Color-coded external reagent packs supplying isotonic diluent, hemolytic lyse, and enzymatic rinse solutions to the analyzer.',
    specsAr: 'Diluent • Lyse • Rinse • توصيل سريع',
    specsEn: 'Diluent • Lyse • Rinse • Quick-Connect Lines',
    accentHex: '#0284C7',
    explodeOffset: [0.16, 0.14, -0.02],
  },
  cbc_front_screen: {
    id: 'cbc_front_screen',
    nameAr: 'الشاشة الأمامية المائلة ولوحة الحالة (CBC & Scattergram)',
    nameEn: 'Front Touchscreen — CBC & Scattergram',
    roleAr:
      'شاشة لمس سريرية أمامية تعرض نتائج تعداد الدم الكامل (WBC / RBC / HGB / PLT) ومخطط التشتت الخماسي الملوّن.',
    roleEn:
      'Sloped clinical touchscreen displaying quantitative CBC indices (WBC, RBC, HGB, PLT) alongside the 5-part differential scattergram.',
    specsAr: 'WBC / RBC / HGB / PLT • Scattergram ملون',
    specsEn: 'CBC Indices • Live 5-Part Scattergram',
    accentHex: '#06B6D4',
    explodeOffset: [0.14, 0.02, 0.22],
  },
};

export const cameraPreset: Instrument3DCameraPreset = {
  viewDirection: [1.85, 1.0, 3.05],
  fovDeg: 36,
  targetHeightFill: 0.67,
  usableHeightMarginFactor: 0.94,
  targetWidthFill: 0.85,
};

function createCbcScreenTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 340;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#071422';
    ctx.fillRect(0, 0, 512, 340);
    ctx.strokeStyle = '#06b6d4';
    ctx.lineWidth = 6;
    ctx.strokeRect(8, 8, 496, 324);

    ctx.fillStyle = '#f43f5e';
    ctx.font = 'bold 20px ui-monospace, monospace';
    ctx.fillText('CBC 5-PART DIFF • EDTA', 24, 42);

    // CBC numeric table on left
    ctx.fillStyle = '#e0f2fe';
    ctx.font = 'bold 26px ui-monospace, monospace';
    ctx.fillText('WBC  6.8  10³/µL', 24, 96);
    ctx.fillText('RBC  4.75 10⁶/µL', 24, 146);
    ctx.fillText('HGB  14.2 g/dL', 24, 196);
    ctx.fillText('PLT  248  10³/µL', 24, 246);

    ctx.fillStyle = '#22c55e';
    ctx.font = 'bold 22px ui-monospace, monospace';
    ctx.fillText('● NORMAL • QC PASS', 24, 302);

    // 5-part scattergram box on right
    ctx.strokeStyle = '#334155';
    ctx.lineWidth = 3;
    ctx.strokeRect(306, 62, 182, 238);

    const clusters: [number, number, string][] = [
      [352, 244, '#38bdf8'], // Lymph
      [372, 198, '#22c55e'], // Mono
      [414, 140, '#facc15'], // Neut
      [454, 188, '#f43f5e'], // Eos
      [340, 274, '#c084fc'], // Baso
    ];
    for (const [cx, cy, col] of clusters) {
      ctx.fillStyle = col;
      for (let i = 0; i < 16; i++) {
        const dx = Math.sin(i * 2.3 + cx) * 14;
        const dy = Math.cos(i * 1.7 + cy) * 16;
        ctx.beginPath();
        ctx.arc(cx + dx, cy + dy, 3.2, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  return tex;
}

export function build(): Instrument3DAssembly {
  const root = new THREE.Group();
  root.name = 'generic_cbc_hematology_procedural';
  const handles: Instrument3DPartHandle[] = [];

  // Materials
  const bodyWhite = new THREE.MeshStandardMaterial({
    color: '#eef2f6',
    roughness: 0.4,
    metalness: 0.08,
  });
  const navyShell = new THREE.MeshStandardMaterial({
    color: '#1b2b42',
    roughness: 0.46,
    metalness: 0.25,
  });
  const tealAccent = new THREE.MeshStandardMaterial({
    color: '#0d9488',
    roughness: 0.32,
    metalness: 0.22,
  });
  const burgundyAccent = new THREE.MeshStandardMaterial({
    color: '#881337',
    roughness: 0.36,
    metalness: 0.18,
  });
  const edtaPurple = new THREE.MeshStandardMaterial({
    color: '#7e22ce',
    roughness: 0.38,
    metalness: 0.08,
  });
  const steelMat = new THREE.MeshStandardMaterial({
    color: '#c6d0da',
    roughness: 0.22,
    metalness: 0.86,
  });
  const rubberBlack = new THREE.MeshStandardMaterial({
    color: '#151e29',
    roughness: 0.85,
    metalness: 0.05,
  });
  const clearGlass = new THREE.MeshStandardMaterial({
    color: '#ddf4ff',
    transparent: true,
    opacity: 0.34,
    roughness: 0.08,
    metalness: 0.06,
    depthWrite: false,
  });
  const bloodRed = new THREE.MeshStandardMaterial({
    color: '#991b1b',
    roughness: 0.26,
    metalness: 0.05,
  });
  const laserGlow = new THREE.MeshStandardMaterial({
    color: '#ef4444',
    emissive: '#ef4444',
    emissiveIntensity: 0.65,
    roughness: 0.2,
  });

  // ── 1) Main Chassis & Pneumatic Base (fixed) ─────────────────────
  const baseGroup = new THREE.Group();
  baseGroup.name = 'cbc_chassis_pneumatic';

  const footGeo = new THREE.CylinderGeometry(0.032, 0.036, 0.022, 14);
  for (const [fx, fz] of [
    [-0.30, -0.22],
    [0.14, -0.22],
    [-0.30, 0.22],
    [0.14, 0.22],
  ]) {
    const foot = new THREE.Mesh(footGeo, rubberBlack);
    foot.position.set(fx, 0.011, fz);
    baseGroup.add(foot);
  }

  // Main tower plinth & body shifted slightly left to balance side reagent bottles
  const plinth = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.068, 0.54), navyShell);
  plinth.position.set(-0.08, 0.056, 0);
  baseGroup.add(plinth);

  const mainTower = new THREE.Mesh(new THREE.BoxGeometry(0.54, 0.62, 0.46), bodyWhite);
  mainTower.position.set(-0.08, 0.40, -0.02);
  baseGroup.add(mainTower);

  // Burgundy hematology & teal accent strips
  const topTrim = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.022, 0.47), burgundyAccent);
  topTrim.position.set(-0.08, 0.71, -0.02);
  baseGroup.add(topTrim);

  const sideTeal = new THREE.Mesh(new THREE.BoxGeometry(0.016, 0.58, 0.028), tealAccent);
  sideTeal.position.set(-0.354, 0.40, 0.16);
  baseGroup.add(sideTeal);

  // Open recessed front aspiration bay niche
  const bayBack = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.28, 0.06), navyShell);
  bayBack.position.set(-0.22, 0.26, 0.20);
  baseGroup.add(bayBack);

  registerInstrumentPart(root, baseGroup, partsMeta.cbc_chassis_pneumatic, handles);

  // ── 2) Front Aspiration Needle & EDTA Tube Holder (+Z) ───────────
  const aspGroup = new THREE.Group();
  aspGroup.name = 'cbc_aspiration_edta';

  const needleBlock = new THREE.Mesh(new THREE.BoxGeometry(0.065, 0.055, 0.055), steelMat);
  needleBlock.position.set(-0.22, 0.37, 0.23);
  aspGroup.add(needleBlock);

  const needle = new THREE.Mesh(new THREE.CylinderGeometry(0.005, 0.005, 0.135, 10), steelMat);
  needle.position.set(-0.22, 0.28, 0.23);
  aspGroup.add(needle);

  // Holder cup & EDTA purple-capped whole-blood tube
  const holder = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.036, 0.048, 16), navyShell);
  holder.position.set(-0.22, 0.145, 0.23);
  aspGroup.add(holder);

  const edtaGlass = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.125, 16), clearGlass);
  edtaGlass.position.set(-0.22, 0.205, 0.23);
  aspGroup.add(edtaGlass);

  const bloodFill = new THREE.Mesh(new THREE.CylinderGeometry(0.019, 0.019, 0.072, 16), bloodRed);
  bloodFill.position.set(-0.22, 0.18, 0.23);
  aspGroup.add(bloodFill);

  const purpleCap = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.026, 16), edtaPurple);
  purpleCap.position.set(-0.22, 0.268, 0.23);
  aspGroup.add(purpleCap);

  registerInstrumentPart(root, aspGroup, partsMeta.cbc_aspiration_edta, handles);

  // ── 3) Impedance RBC/PLT & WBC Counting Baths (-X, +Y) ───────────
  const bathGroup = new THREE.Group();
  bathGroup.name = 'cbc_impedance_baths';

  for (const bx of [-0.24, -0.11]) {
    const bath = new THREE.Mesh(new THREE.CylinderGeometry(0.042, 0.042, 0.13, 18), clearGlass);
    bath.position.set(bx, 0.43, -0.02);
    bathGroup.add(bath);

    const collar = new THREE.Mesh(new THREE.CylinderGeometry(0.046, 0.046, 0.018, 18), tealAccent);
    collar.position.set(bx, 0.37, -0.02);
    bathGroup.add(collar);

    const elec = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, 0.095, 10), steelMat);
    elec.position.set(bx, 0.425, -0.02);
    bathGroup.add(elec);
  }

  registerInstrumentPart(root, bathGroup, partsMeta.cbc_impedance_baths, handles);

  // ── 4) Optical Flow Cell & Laser Scatter Module (+Y) ─────────────
  const laserGroup = new THREE.Group();
  laserGroup.name = 'cbc_flow_cell_laser';

  const benchPlate = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.026, 0.18), navyShell);
  benchPlate.position.set(0.0, 0.52, -0.03);
  laserGroup.add(benchPlate);

  const flowCell = new THREE.Mesh(new THREE.BoxGeometry(0.042, 0.095, 0.042), clearGlass);
  flowCell.position.set(0.0, 0.58, -0.03);
  laserGroup.add(flowCell);

  const laserTube = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.085, 14), steelMat);
  laserTube.rotation.z = Math.PI / 2;
  laserTube.position.set(-0.08, 0.58, -0.03);
  laserGroup.add(laserTube);

  const emitterTip = new THREE.Mesh(new THREE.SphereGeometry(0.012, 12, 10), laserGlow);
  emitterTip.position.set(-0.035, 0.58, -0.03);
  laserGroup.add(emitterTip);

  const scatterDet = new THREE.Mesh(new THREE.BoxGeometry(0.045, 0.072, 0.065), tealAccent);
  scatterDet.position.set(0.08, 0.58, -0.03);
  laserGroup.add(scatterDet);

  registerInstrumentPart(root, laserGroup, partsMeta.cbc_flow_cell_laser, handles);

  // ── 5) Syringe Diluters & Solenoid Valve Manifold (-X, +Z) ───────
  const syrGroup = new THREE.Group();
  syrGroup.name = 'cbc_syringe_valves';

  const valveBlock = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.055, 0.075), navyShell);
  valveBlock.position.set(-0.18, 0.24, 0.02);
  syrGroup.add(valveBlock);

  for (let i = 0; i < 3; i++) {
    const barrel = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.016, 0.12, 12), clearGlass);
    barrel.position.set(-0.24 + i * 0.06, 0.32, 0.02);
    const plunger = new THREE.Mesh(new THREE.CylinderGeometry(0.011, 0.011, 0.09, 10), steelMat);
    plunger.position.set(-0.24 + i * 0.06, 0.35, 0.02);
    syrGroup.add(barrel, plunger);
  }

  registerInstrumentPart(root, syrGroup, partsMeta.cbc_syringe_valves, handles);

  // ── 6) Diluent / Lyse / Rinse Reagent Bottles (+X, +Y) ───────────
  const reagGroup = new THREE.Group();
  reagGroup.name = 'cbc_reagent_bottles';

  const bottleSpecs: [number, number, number, string][] = [
    [0.31, -0.10, 0.28, '#0ea5e9'], // Diluent
    [0.31, 0.09, 0.20, '#eab308'], // Lyse
    [0.41, 0.0, 0.16, '#14b8a6'], // Rinse
  ];
  bottleSpecs.forEach(([rx, rz, rh, capHex]) => {
    const bottle = new THREE.Mesh(new THREE.BoxGeometry(0.115, rh, 0.125), bodyWhite);
    bottle.position.set(rx, rh / 2, rz);
    const cap = new THREE.Mesh(
      new THREE.CylinderGeometry(0.026, 0.028, 0.032, 14),
      new THREE.MeshStandardMaterial({ color: capHex, roughness: 0.35 })
    );
    cap.position.set(rx, rh + 0.016, rz);
    const lineCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(rx, rh + 0.032, rz),
      new THREE.Vector3(rx - 0.08, rh + 0.09, rz),
      new THREE.Vector3(0.19, rh + 0.04, rz * 0.5),
    ]);
    reagGroup.add(
      bottle,
      cap,
      new THREE.Mesh(new THREE.TubeGeometry(lineCurve, 16, 0.006, 8, false), clearGlass)
    );
  });

  registerInstrumentPart(root, reagGroup, partsMeta.cbc_reagent_bottles, handles);

  // ── 7) Front Touchscreen — CBC & Scattergram (+X, +Z) ────────────
  const uiGroup = new THREE.Group();
  uiGroup.name = 'cbc_front_screen';

  const bezel = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.24, 0.032), navyShell);
  bezel.position.set(0.02, 0.51, 0.218);
  bezel.rotation.x = -0.14;
  uiGroup.add(bezel);

  const lcd = new THREE.Mesh(
    new THREE.PlaneGeometry(0.29, 0.205),
    new THREE.MeshBasicMaterial({ map: createCbcScreenTexture() })
  );
  lcd.position.set(0.02, 0.512, 0.236);
  lcd.rotation.x = -0.14;
  uiGroup.add(lcd);

  registerInstrumentPart(root, uiGroup, partsMeta.cbc_front_screen, handles);

  // Strict grounding check
  root.updateMatrixWorld(true);
  const preBox = new THREE.Box3().setFromObject(root);
  if (Math.abs(preBox.min.y) > 0.0005) {
    root.position.y -= preBox.min.y;
    root.updateMatrixWorld(true);
  }
  const boundingBox = new THREE.Box3().setFromObject(root);
  const triangleCount = countObjectTriangles(root);

  return { root, parts: handles, source: 'procedural', triangleCount, boundingBox };
}
