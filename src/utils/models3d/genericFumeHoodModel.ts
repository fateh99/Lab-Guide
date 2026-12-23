import * as THREE from 'three';
import type {
  Instrument3DAssembly,
  Instrument3DCameraPreset,
  Instrument3DPartHandle,
  Instrument3DPartMetadata,
} from '../../types/instrument3DModel';
import { countObjectTriangles, registerInstrumentPart } from '../instrument3DGlbLoader';

export const partsMeta: Record<string, Instrument3DPartMetadata> = {
  fh_cabinet_frame: {
    id: 'fh_cabinet_frame',
    nameAr: 'الهيكل الرئيسي وخزانة التخزين السفلية',
    nameEn: 'Main Cabinet Frame & Base Solvent Storage',
    roleAr:
      'هيكل فولاذي مطلي بالإيبوكسي يضم حجرة سحب علوية معزولة وخزانة تخزين سفلية مزدوجة الأبواب مهوّاة لحفظ المذيبات الكيميائية بأمان.',
    roleEn:
      'Epoxy-coated steel superstructure housing the upper containment enclosure atop a double-door ventilated flammable solvent storage base.',
    specsAr: 'هيكل مقاوم للكيماويات • خزانة مذيبات مهوّاة • إضاءة LED داخلية',
    specsEn: 'Chemical-Proof Frame • Solvent Base • Recessed LED',
    accentHex: '#1E293B',
    explodeOffset: [0, 0, 0],
  },
  fh_sliding_sash: {
    id: 'fh_sliding_sash',
    nameAr: 'لوح الزجاج الأمامي المنزلق وحاجز المسند الهوائي',
    nameEn: 'Sliding Safety Glass Sash & Airfoil',
    roleAr:
      'حاجز رأسي من زجاج الأمان المقوّى يضبط ارتفاع فتحة العمل لحماية المستخدم من التناثر والأبخرة مع مسند هوائي أمامي يمنع الاضطراب.',
    roleEn:
      'Counterbalanced vertical laminated safety glass sash protecting the operator, paired with a streamlined lower airfoil sill preventing eddies.',
    specsAr: 'زجاج أمان منزلق • مسند هوائي انسيابي • مقبض فيروزي كامل',
    specsEn: 'Vertical Safety Sash • Streamlined Airfoil • Full Grip',
    accentHex: '#38BDF8',
    explodeOffset: [0, 0, 0.42],
  },
  fh_epoxy_worktop: {
    id: 'fh_epoxy_worktop',
    nameAr: 'سطح العمل المقاوم للحرارة والأحماض والحوض',
    nameEn: 'Epoxy/Phenolic Worktop & Cup Sink',
    roleAr:
      'سطح سميك من راتنج الإيبوكسي بحافة مانعة للانسكاب ومغسلة كوب صغيرة مع صنبور ماء للتخلص السريع من التسربات العرضية.',
    roleEn:
      'Thick marine-edged epoxy resin work surface resistant to acids and solvents, fitted with a rear cup sink and gooseneck faucet.',
    specsAr: 'راتنج إيبوكسي بحافة مرتفعة • حوض كوب مدمج • مقاومة للأحماض',
    specsEn: 'Dished Epoxy Worktop • Integrated Cup Sink • Acid-Proof',
    accentHex: '#334155',
    explodeOffset: [0, -0.14, 0.42],
  },
  fh_rear_baffles: {
    id: 'fh_rear_baffles',
    nameAr: 'حواجز توجيه تدفق الهواء الخلفية',
    nameEn: 'Rear Exhaust Baffles',
    roleAr:
      'صفائح خلفية مشقّقة بثلاث مستويات تسحب الأبخرة الثقيلة والخفيفة بالتساوي من كامل عمق الحجرة نحو قناة العادم الخلفية.',
    roleEn:
      'Multi-slot rear baffle plates drawing both heavy and buoyant chemical vapors uniformly across the chamber depth into the exhaust plenum.',
    specsAr: 'سحب متدرج 3 فتحات • توازن تدفق صفائحي • سهولة فك للتنظيف',
    specsEn: '3-Tier Exhaust Slots • Laminar Capture • Washable',
    accentHex: '#64748B',
    explodeOffset: [0, 0.28, -0.10],
  },
  fh_exhaust_collar: {
    id: 'fh_exhaust_collar',
    nameAr: 'قناة وطوق العادم العلوي',
    nameEn: 'Exhaust Duct Collar & Damper',
    roleAr:
      'وصلة السحب العلوية المخروطية التي تربط حجرة الغازات بنظام العادم المركزي مع بوابة خانقة لضبط معدل التدفق الهوائي.',
    roleEn:
      'Tapered upper plenum transition collar coupling the hood to facility ductwork, fitted with a manual balancing damper blade.',
    specsAr: 'طوق دائري معياري • بوابة موازنة تدفق • إحكام ضد التسرب',
    specsEn: 'Standard Round Collar • Balancing Damper • Sealed Joint',
    accentHex: '#0D9488',
    explodeOffset: [0, 0.34, 0],
  },
  fh_airflow_monitor: {
    id: 'fh_airflow_monitor',
    nameAr: 'لوحة مراقبة سرعة الهواء ومفاتيح الغاز والماء والإضاءة',
    nameEn: 'Airflow Monitor & Utility Valves',
    roleAr:
      'شاشة رقمية تقيس سرعة وجه الهواء باستمرار (0.50 m/s) وتطلق إنذاراً عند انخفاضها، مع صمامات أمامية ملوّنة للغاز والماء والهواء.',
    roleEn:
      'Continuous face-velocity monitor verifying safe inward capture (0.50 m/s) with color-coded remote valves for gas, water, air, and lighting.',
    specsAr: '0.50 m/s آمن • إنذار انخفاض تدفق • صمامات أمامية ملوّنة',
    specsEn: '0.50 m/s Monitor • Low-Flow Alarm • Remote Valves',
    accentHex: '#06B6D4',
    explodeOffset: [0.36, 0.04, 0.36],
  },
};

export const cameraPreset: Instrument3DCameraPreset = {
  viewDirection: [1.85, 0.72, 3.1],
  fovDeg: 36,
  targetHeightFill: 0.66,
  usableHeightMarginFactor: 0.94,
  targetWidthFill: 0.85,
};

function createAirflowMonitorTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 384;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#071422';
    ctx.fillRect(0, 0, 256, 384);
    ctx.strokeStyle = '#0d9488';
    ctx.lineWidth = 5;
    ctx.strokeRect(8, 8, 240, 368);

    ctx.fillStyle = '#10b981';
    ctx.fillRect(24, 24, 208, 36);
    ctx.fillStyle = '#022c22';
    ctx.font = 'bold 20px ui-monospace, monospace';
    ctx.fillText('● FLOW SAFE', 48, 49);

    ctx.fillStyle = '#94a3b8';
    ctx.font = 'bold 16px ui-monospace, monospace';
    ctx.fillText('FACE VELOCITY', 44, 102);

    ctx.fillStyle = '#38bdf8';
    ctx.font = 'bold 62px ui-monospace, monospace';
    ctx.fillText('0.50', 44, 174);
    ctx.fillStyle = '#2dd4bf';
    ctx.font = 'bold 26px ui-monospace, monospace';
    ctx.fillText('m/s', 98, 212);

    ctx.fillStyle = '#1e293b';
    ctx.fillRect(28, 240, 200, 18);
    ctx.fillStyle = '#10b981';
    ctx.fillRect(28, 240, 140, 18);

    ctx.fillStyle = '#cbd5e1';
    ctx.font = 'bold 15px ui-monospace, monospace';
    ctx.fillText('SASH: 450 mm OK', 42, 294);
    ctx.fillStyle = '#f59e0b';
    ctx.fillText('GAS   •   WATER', 42, 330);
    ctx.fillStyle = '#06b6d4';
    ctx.fillText('AIR   •   LIGHT', 42, 356);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  return tex;
}

export function build(): Instrument3DAssembly {
  const root = new THREE.Group();
  root.name = 'generic_fume_hood_procedural';
  const handles: Instrument3DPartHandle[] = [];

  const bodyWhite = new THREE.MeshStandardMaterial({ color: 0xeef3f8, roughness: 0.36, metalness: 0.1 });
  const linerWhite = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.3, metalness: 0.05 });
  const navyMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.42, metalness: 0.3 });
  const slateMat = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.48, metalness: 0.38 });
  const steelMat = new THREE.MeshStandardMaterial({ color: 0xcbd5e1, roughness: 0.24, metalness: 0.82 });
  const epoxyMat = new THREE.MeshStandardMaterial({ color: 0x1f2937, roughness: 0.32, metalness: 0.14 });
  const tealMat = new THREE.MeshStandardMaterial({ color: 0x0d9488, roughness: 0.28, metalness: 0.24 });
  const cyanMat = new THREE.MeshStandardMaterial({ color: 0x06b6d4, roughness: 0.28, metalness: 0.22 });
  const amberMat = new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.32, metalness: 0.2 });
  const blueValve = new THREE.MeshStandardMaterial({ color: 0x0284c7, roughness: 0.3, metalness: 0.24 });
  const rubberMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.9 });
  const glassMat = new THREE.MeshStandardMaterial({
    color: 0xdbeafe,
    transparent: true,
    opacity: 0.32,
    roughness: 0.08,
    depthWrite: false,
  });

  const footH = 0.036;
  const W = 1.40;
  const D = 0.80;

  // 1. MAIN CABINET FRAME & BASE SOLVENT STORAGE (FIXED)
  const frameGroup = new THREE.Group();
  [
    [-0.60, -0.32],
    [0.60, -0.32],
    [-0.60, 0.32],
    [0.60, 0.32],
  ].forEach(([fx, fz]) => {
    const foot = new THREE.Mesh(new THREE.CylinderGeometry(0.048, 0.056, footH, 12), rubberMat);
    foot.position.set(fx, footH / 2, fz);
    frameGroup.add(foot);
  });

  // Base solvent storage cabinet (y = footH..0.68)
  const kickPlate = new THREE.Mesh(new THREE.BoxGeometry(W - 0.04, 0.075, D - 0.08), navyMat);
  kickPlate.position.set(0, footH + 0.0375, -0.02);
  const baseCab = new THREE.Mesh(new THREE.BoxGeometry(W, 0.565, D), bodyWhite);
  baseCab.position.set(0, footH + 0.075 + 0.2825, 0);

  // Double solvent storage doors + vertical teal handles + warning diamond
  [-0.33, 0.33].forEach((dx) => {
    const door = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.50, 0.025), bodyWhite);
    door.position.set(dx, footH + 0.36, D / 2 + 0.012);
    const doorLine = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.018, 0.03), navyMat);
    doorLine.position.set(dx, footH + 0.605, D / 2 + 0.012);
    const handle = new THREE.Mesh(new THREE.BoxGeometry(0.026, 0.18, 0.036), tealMat);
    handle.position.set(dx > 0 ? 0.09 : -0.09, footH + 0.38, D / 2 + 0.032);
    frameGroup.add(door, doorLine, handle);
  });
  const hazardBadge = new THREE.Mesh(new THREE.BoxGeometry(0.075, 0.075, 0.012), amberMat);
  hazardBadge.rotation.z = Math.PI / 4;
  hazardBadge.position.set(-0.46, footH + 0.44, D / 2 + 0.028);

  // Upper hood outer shell (left/right cheeks, back wall, top header)
  const deckY = footH + 0.68;
  const upperH = 0.88;
  const cheekW = 0.11;
  const leftCheek = new THREE.Mesh(new THREE.BoxGeometry(cheekW, upperH, D), bodyWhite);
  leftCheek.position.set(-W / 2 + cheekW / 2, deckY + upperH / 2, 0);
  const rightCheek = new THREE.Mesh(new THREE.BoxGeometry(cheekW, upperH, D), bodyWhite);
  rightCheek.position.set(W / 2 - cheekW / 2, deckY + upperH / 2, 0);
  const hoodBack = new THREE.Mesh(new THREE.BoxGeometry(W - cheekW * 2, upperH, 0.06), linerWhite);
  hoodBack.position.set(0, deckY + upperH / 2, -D / 2 + 0.03);
  const header = new THREE.Mesh(new THREE.BoxGeometry(W, 0.22, D), bodyWhite);
  header.position.set(0, deckY + upperH + 0.11, 0);
  const headerBand = new THREE.Mesh(new THREE.BoxGeometry(W + 0.02, 0.048, D + 0.02), navyMat);
  headerBand.position.set(0, deckY + upperH + 0.21, 0);
  const tealStrip = new THREE.Mesh(new THREE.BoxGeometry(W + 0.02, 0.026, 0.03), tealMat);
  tealStrip.position.set(0, deckY + upperH + 0.02, D / 2 + 0.01);

  // Recessed interior LED light bar
  const ledBar = new THREE.Mesh(
    new THREE.BoxGeometry(0.86, 0.022, 0.08),
    new THREE.MeshBasicMaterial({ color: 0xe0f2fe })
  );
  ledBar.position.set(0, deckY + upperH - 0.015, 0.06);

  frameGroup.add(
    kickPlate,
    baseCab,
    hazardBadge,
    leftCheek,
    rightCheek,
    hoodBack,
    header,
    headerBand,
    tealStrip,
    ledBar
  );
  registerInstrumentPart(root, frameGroup, partsMeta.fh_cabinet_frame, handles);

  // 2. SLIDING SAFETY GLASS SASH & AIRFOIL (+Z)
  const sashGroup = new THREE.Group();
  const sashW = W - cheekW * 2 - 0.02;
  const sashH = 0.56;
  const sashY = deckY + 0.28 + sashH / 2;
  const sashZ = D / 2 - 0.035;

  const glassPane = new THREE.Mesh(new THREE.BoxGeometry(sashW - 0.04, sashH - 0.04, 0.018), glassMat);
  glassPane.position.set(0, sashY, sashZ);
  const railBottom = new THREE.Mesh(new THREE.BoxGeometry(sashW, 0.042, 0.034), tealMat);
  railBottom.position.set(0, sashY - sashH / 2 + 0.02, sashZ);
  const railTop = new THREE.Mesh(new THREE.BoxGeometry(sashW, 0.032, 0.032), navyMat);
  railTop.position.set(0, sashY + sashH / 2 - 0.016, sashZ);
  const stileL = new THREE.Mesh(new THREE.BoxGeometry(0.026, sashH, 0.032), navyMat);
  stileL.position.set(-sashW / 2 + 0.013, sashY, sashZ);
  const stileR = stileL.clone();
  stileR.position.x = sashW / 2 - 0.013;

  // Lower streamlined airfoil sill at front lip
  const airfoil = new THREE.Mesh(new THREE.BoxGeometry(sashW, 0.034, 0.075), steelMat);
  airfoil.position.set(0, deckY + 0.02, D / 2 + 0.02);

  sashGroup.add(glassPane, railBottom, railTop, stileL, stileR, airfoil);
  registerInstrumentPart(root, sashGroup, partsMeta.fh_sliding_sash, handles);

  // 3. EPOXY/PHENOLIC WORKTOP & CUP SINK (+Z, -Y carefully)
  const topGroup = new THREE.Group();
  const worktop = new THREE.Mesh(new THREE.BoxGeometry(W - 0.02, 0.044, D + 0.04), epoxyMat);
  worktop.position.set(0, deckY - 0.022, 0.02);

  const cupSink = new THREE.Mesh(new THREE.CylinderGeometry(0.072, 0.058, 0.05, 16), navyMat);
  cupSink.position.set(-0.42, deckY - 0.015, -0.18);
  const faucetPipe = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.20, 10), steelMat);
  faucetPipe.position.set(-0.42, deckY + 0.10, -0.25);
  const faucetSpout = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.02, 0.09), steelMat);
  faucetSpout.position.set(-0.42, deckY + 0.195, -0.205);

  // Small sample flask props on deck for laboratory scale
  const propFlask = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.068, 0.16, 14), glassMat);
  propFlask.position.set(0.18, deckY + 0.08, -0.02);
  const propBeaker = new THREE.Mesh(new THREE.CylinderGeometry(0.052, 0.05, 0.12, 14), glassMat);
  propBeaker.position.set(0.36, deckY + 0.06, 0.04);

  topGroup.add(worktop, cupSink, faucetPipe, faucetSpout, propFlask, propBeaker);
  registerInstrumentPart(root, topGroup, partsMeta.fh_epoxy_worktop, handles);

  // 4. REAR EXHAUST BAFFLES (+Y)
  const baffleGroup = new THREE.Group();
  const bfW = W - cheekW * 2 - 0.06;
  const bfZ = -D / 2 + 0.12;
  [0.18, 0.46, 0.72].forEach((by) => {
    const slat = new THREE.Mesh(new THREE.BoxGeometry(bfW, 0.18, 0.024), linerWhite);
    slat.position.set(0, deckY + by, bfZ);
    const slotAccent = new THREE.Mesh(new THREE.BoxGeometry(bfW - 0.06, 0.018, 0.028), slateMat);
    slotAccent.position.set(0, deckY + by - 0.08, bfZ);
    baffleGroup.add(slat, slotAccent);
  });
  registerInstrumentPart(root, baffleGroup, partsMeta.fh_rear_baffles, handles);

  // 5. EXHAUST DUCT COLLAR & DAMPER (+Y)
  const ductGroup = new THREE.Group();
  const ductBaseY = deckY + upperH + 0.22;
  const plenumBoot = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.28, 0.12, 20), steelMat);
  plenumBoot.position.set(0, ductBaseY + 0.06, -0.04);
  const collar = new THREE.Mesh(new THREE.CylinderGeometry(0.165, 0.165, 0.16, 20), slateMat);
  collar.position.set(0, ductBaseY + 0.20, -0.04);
  const damperLever = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.022, 0.032), tealMat);
  damperLever.position.set(0.21, ductBaseY + 0.20, -0.04);
  ductGroup.add(plenumBoot, collar, damperLever);
  registerInstrumentPart(root, ductGroup, partsMeta.fh_exhaust_collar, handles);

  // 6. AIRFLOW MONITOR & UTILITY VALVES (+X, +Z)
  const monGroup = new THREE.Group();
  const monBox = new THREE.Mesh(new THREE.BoxGeometry(0.095, 0.24, 0.045), navyMat);
  monBox.position.set(W / 2 - cheekW / 2, deckY + 0.56, D / 2 + 0.022);
  const monLcd = new THREE.Mesh(
    new THREE.PlaneGeometry(0.082, 0.18),
    new THREE.MeshBasicMaterial({ map: createAirflowMonitorTexture() })
  );
  monLcd.position.set(W / 2 - cheekW / 2, deckY + 0.56, D / 2 + 0.046);
  monGroup.add(monBox, monLcd);

  // Color-coded utility valve knobs on right cheek below monitor
  [
    { y: 0.34, mat: amberMat }, // Gas
    { y: 0.25, mat: blueValve }, // Water
    { y: 0.16, mat: cyanMat }, // Air
    { y: 0.07, mat: tealMat }, // Light switch
  ].forEach((v) => {
    const knob = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.024, 0.042, 12), v.mat);
    knob.rotation.x = Math.PI / 2;
    knob.position.set(W / 2 - cheekW / 2, deckY + v.y, D / 2 + 0.022);
    monGroup.add(knob);
  });
  registerInstrumentPart(root, monGroup, partsMeta.fh_airflow_monitor, handles);

  root.updateMatrixWorld(true);
  const boundingBox = new THREE.Box3().setFromObject(root);
  const triangleCount = countObjectTriangles(root);

  return { root, parts: handles, source: 'procedural', triangleCount, boundingBox };
}
