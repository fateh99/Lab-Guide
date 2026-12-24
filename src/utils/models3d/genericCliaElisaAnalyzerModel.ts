import * as THREE from 'three';
import type {
  Instrument3DAssembly,
  Instrument3DCameraPreset,
  Instrument3DPartHandle,
  Instrument3DPartMetadata,
} from '../../types/instrument3DModel';
import { countObjectTriangles, registerInstrumentPart } from '../instrument3DGlbLoader';

export const partsMeta: Record<string, Instrument3DPartMetadata> = {
  clia_chassis_substrate: {
    id: 'clia_chassis_substrate',
    nameAr: 'الهيكل الرئيسي وحجرة عبوات الركيزة السفلية',
    nameEn: 'Main Chassis & Substrate Bottle Bay',
    roleAr:
      'هيكل مناعي مكتبي حديث يضم حجرة سفلية مخصّصة لزجاجتي ركيزة التألق الكيميائي الكهرمانيتين (Substrate A/B) مع توهّج سماوي-بنفسجي ناعم.',
    roleEn:
      'Streamlined benchtop immunoassay chassis housing a recessed front bay for amber chemiluminescent Substrate A/B bottles.',
    specsAr: 'هيكل أبيض/كحلي • زجاجتا Substrate A/B • CLIA/ELISA',
    specsEn: 'White/Navy Body • Amber Substrate A/B Bay',
    accentHex: '#6366F1',
    explodeOffset: [0, 0, 0],
  },
  clia_interlock_lid: {
    id: 'clia_interlock_lid',
    nameAr: 'الغطاء المقوّس الواقي شبه الشفاف',
    nameEn: 'Curved Smoked Interlock Lid',
    roleAr:
      'غطاء واقٍ مقوّس شبه شفاف داكن يحمي صفيحة التفاعل وكواشف الحبيبات المغناطيسية من الضوء المحيط والتلوث أثناء التحليل.',
    roleEn:
      'Curved smoked translucent safety lid shielding the reaction plate and magnetic-bead reagents from dust and ambient light.',
    specsAr: 'غطاء مقوّس شفاف • قفل أمان متداخل',
    specsEn: 'Smoked Curved Lid • Interlocked Access',
    accentHex: '#38BDF8',
    explodeOffset: [0, 0.22, -0.08],
  },
  clia_sample_reagent: {
    id: 'clia_sample_reagent',
    nameAr: 'رف أنابيب العينات ودوّار كواشف الحبيبات المغناطيسية',
    nameEn: 'Sample Rack & Magnetic-Bead Reagent Carousel',
    roleAr:
      'رف لأنابيب المصل ذات الأغطية الصفراء (SST) بجانب دوّار مبرّد لكواشف الأجسام المضادة المرتبطة بالحبيبات المغناطيسية.',
    roleEn:
      'Serum SST sample rack paired beside a cooled rotary carousel organizing magnetic-bead conjugate reagent packs.',
    specsAr: 'رف مصل SST • دوّار حبيبات مغناطيسية',
    specsEn: 'Serum Tube Rack • Magnetic-Bead Reagent Carousel',
    accentHex: '#0D9488',
    explodeOffset: [-0.14, 0.04, 0.18],
  },
  clia_microplate_shuttle: {
    id: 'clia_microplate_shuttle',
    nameAr: 'مكوك صفيحة الـ 96 بئراً وأوعية التفاعل',
    nameEn: '96-Well Reaction Microplate Shuttle',
    roleAr:
      'مكوك خطي يحمل صفيحة التفاعل الميكروية (96 بئراً) وينقلها بسلاسة بين محطات التوزيع والتحضين والغسيل والقراءة.',
    roleEn:
      'Linear carrier shuttle transporting the 96-well chemiluminescent reaction microplate between dispensing, wash, and read bays.',
    specsAr: 'صفيحة 96 بئراً • نقل آلي سلس',
    specsEn: '96-Well Plate Shuttle • Automated Indexing',
    accentHex: '#06B6D4',
    explodeOffset: [0, 0.02, 0.24],
  },
  clia_washer_arm: {
    id: 'clia_washer_arm',
    nameAr: 'رأس الغسيل ذو الـ 8 قنوات وذراع التوزيع',
    nameEn: '8-Channel Manifold Washer Head & Pipetting Arm',
    roleAr:
      'رأس غسيل آلي من 8 قنوات متوازية يغسل الآبار ويزيل المركبات غير المرتبطة قبل حقن الركيزة المضيئة، ترافقه ذراع توزيع دقيقة.',
    roleEn:
      'Automated 8-channel stainless washer manifold aspirating and rinsing unbound conjugates ahead of trigger substrate injection.',
    specsAr: 'رأس غسيل 8 قنوات • ذراع توزيع دقيقة',
    specsEn: '8-Channel Washer Head • Precision Pipetting Arm',
    accentHex: '#0284C7',
    explodeOffset: [0, 0.26, 0.0],
  },
  clia_luminometer_pmt: {
    id: 'clia_luminometer_pmt',
    nameAr: 'حجرة مقياس التألق المعتمة وكاشف PMT',
    nameEn: 'Light-Tight Luminometer Chamber & PMT',
    roleAr:
      'غرفة قراءة مظلمة تماماً تحوي أنبوب المضاعف الضوئي (PMT) عالي الحساسية لالتقاط الفوتونات الصادرة عن التفاعل بوحدة RLU.',
    roleEn:
      'Light-tight anodized luminometer chamber housing a high-sensitivity photomultiplier tube (PMT) counting chemiluminescent photons (RLU).',
    specsAr: 'غرفة معتمة • كاشف PMT • حساسية RLU عالية',
    specsEn: 'Light-Tight Bay • PMT Detector • RLU Sensitivity',
    accentHex: '#8B5CF6',
    explodeOffset: [0.14, 0.16, -0.02],
  },
  clia_front_screen: {
    id: 'clia_front_screen',
    nameAr: 'شاشة العرض الأمامية (RLU / ng/mL)',
    nameEn: 'Front Touchscreen — RLU / ng/mL',
    roleAr:
      'شاشة لمس أمامية تعرض شدة التألق الكيميائي (RLU) والتركيزات الكمية للهرمونات والمؤشرات الحيوية (TSH / Trop-I).',
    roleEn:
      'Sloped front touchscreen presenting chemiluminescent photon counts (RLU), quantitative biomarker concentrations, and QC status.',
    specsAr: '485,200 RLU • TSH / Trop-I • منحنى المعايرة',
    specsEn: 'RLU Readout • TSH / Trop-I • Calibration Curve',
    accentHex: '#06B6D4',
    explodeOffset: [0.14, 0.02, 0.22],
  },
};

export const cameraPreset: Instrument3DCameraPreset = {
  viewDirection: [1.75, 1.15, 3.05],
  fovDeg: 36,
  targetHeightFill: 0.64,
  usableHeightMarginFactor: 0.94,
  targetWidthFill: 0.86,
};

function createCliaPlateTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 384;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(0, 0, 384, 256);
    const cols = 12;
    const rows = 8;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const x = 22 + c * 30.8;
        const y = 20 + r * 30.8;
        const bright = (r * 3 + c) % 4 === 0;
        ctx.fillStyle = bright ? '#67e8f9' : '#38bdf8';
        if ((r + c) % 5 === 0) ctx.fillStyle = '#c4b5fd';
        ctx.beginPath();
        ctx.arc(x, y, 10, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

function createCliaScreenTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 240;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#071324';
    ctx.fillRect(0, 0, 512, 240);
    ctx.strokeStyle = '#818cf8';
    ctx.lineWidth = 5;
    ctx.strokeRect(8, 8, 496, 224);

    ctx.fillStyle = '#a5b4fc';
    ctx.font = 'bold 20px ui-monospace, monospace';
    ctx.fillText('CLIA / ELISA  •  CHEMILUMINESCENCE', 22, 40);

    ctx.fillStyle = '#67e8f9';
    ctx.font = 'bold 34px ui-monospace, monospace';
    ctx.fillText('485,200 RLU', 22, 98);

    ctx.fillStyle = '#e0f2fe';
    ctx.font = 'bold 26px ui-monospace, monospace';
    ctx.fillText('TSH:    2.14 mIU/L', 22, 152);
    ctx.fillText('Trop-I: 12.4 ng/mL', 22, 194);

    ctx.fillStyle = '#22c55e';
    ctx.font = 'bold 22px ui-monospace, monospace';
    ctx.fillText('● PMT LOCK • CAL VALID', 22, 226);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  return tex;
}

export function build(): Instrument3DAssembly {
  const root = new THREE.Group();
  root.name = 'generic_clia_elisa_analyzer_procedural';
  const handles: Instrument3DPartHandle[] = [];

  // Shared materials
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
  const cliaGlow = new THREE.MeshStandardMaterial({
    color: '#a5f3fc',
    emissive: '#6366f1',
    emissiveIntensity: 0.55,
    roughness: 0.22,
  });
  const steelMat = new THREE.MeshStandardMaterial({
    color: '#c2ccd6',
    roughness: 0.24,
    metalness: 0.85,
  });
  const rubberBlack = new THREE.MeshStandardMaterial({
    color: '#151e29',
    roughness: 0.85,
    metalness: 0.05,
  });
  const hoodAcrylic = new THREE.MeshStandardMaterial({
    color: '#111e3d',
    transparent: true,
    opacity: 0.28,
    roughness: 0.08,
    metalness: 0.14,
    depthWrite: false,
  });
  const amberBottle = new THREE.MeshStandardMaterial({
    color: '#b45309',
    transparent: true,
    opacity: 0.72,
    roughness: 0.2,
    metalness: 0.05,
    depthWrite: false,
  });
  const sstYellow = new THREE.MeshStandardMaterial({
    color: '#eab308',
    roughness: 0.35,
  });
  const clearGlass = new THREE.MeshStandardMaterial({
    color: '#e0f2fe',
    transparent: true,
    opacity: 0.38,
    roughness: 0.1,
    metalness: 0.05,
    depthWrite: false,
  });

  // ── 1) Main Chassis & Substrate Bottle Bay (fixed) ───────────────
  const baseGroup = new THREE.Group();
  baseGroup.name = 'clia_chassis_substrate';

  const footGeo = new THREE.CylinderGeometry(0.032, 0.036, 0.02, 14);
  for (const [fx, fz] of [
    [-0.36, -0.22],
    [0.36, -0.22],
    [-0.36, 0.22],
    [0.36, 0.22],
  ]) {
    const foot = new THREE.Mesh(footGeo, rubberBlack);
    foot.position.set(fx, 0.01, fz);
    baseGroup.add(foot);
  }

  const plinth = new THREE.Mesh(new THREE.BoxGeometry(0.84, 0.11, 0.56), navyShell);
  plinth.position.set(0, 0.075, 0);
  baseGroup.add(plinth);

  const deck = new THREE.Mesh(new THREE.BoxGeometry(0.82, 0.065, 0.54), bodyWhite);
  deck.position.set(0, 0.16, 0);
  baseGroup.add(deck);

  const rearWall = new THREE.Mesh(new THREE.BoxGeometry(0.82, 0.28, 0.14), bodyWhite);
  rearWall.position.set(0, 0.32, -0.20);
  baseGroup.add(rearWall);

  // Subtle chemiluminescent cyan-violet front accent bar
  const glowBar = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.012, 0.014), cliaGlow);
  glowBar.position.set(0, 0.19, 0.275);
  baseGroup.add(glowBar);

  // Two amber Substrate A/B bottles recessed on lower-left front bay
  for (const [bx, capHex] of [
    [-0.30, '#06b6d4'],
    [-0.20, '#8b5cf6'],
  ] as const) {
    const b = new THREE.Mesh(new THREE.CylinderGeometry(0.038, 0.04, 0.105, 16), amberBottle);
    b.position.set(bx, 0.088, 0.22);
    const cap = new THREE.Mesh(
      new THREE.CylinderGeometry(0.02, 0.022, 0.02, 12),
      new THREE.MeshStandardMaterial({ color: capHex, roughness: 0.32 })
    );
    cap.position.set(bx, 0.148, 0.22);
    baseGroup.add(b, cap);
  }

  registerInstrumentPart(root, baseGroup, partsMeta.clia_chassis_substrate, handles);

  // ── 2) Curved Smoked Interlock Lid (+Y, -Z) ──────────────────────
  const lidGroup = new THREE.Group();
  lidGroup.name = 'clia_interlock_lid';

  const topLid = new THREE.Mesh(new THREE.BoxGeometry(0.80, 0.016, 0.38), hoodAcrylic);
  topLid.position.set(0, 0.455, 0.05);
  const frontLid = new THREE.Mesh(new THREE.BoxGeometry(0.80, 0.24, 0.016), hoodAcrylic);
  frontLid.position.set(0, 0.335, 0.245);
  frontLid.rotation.x = -0.18;
  const lidTrim = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.016, 0.022), tealAccent);
  lidTrim.position.set(0, 0.22, 0.27);
  lidGroup.add(topLid, frontLid, lidTrim);

  registerInstrumentPart(root, lidGroup, partsMeta.clia_interlock_lid, handles);

  // ── 3) Sample Rack & Magnetic-Bead Reagent Carousel (-X, +Z) ─────
  const srGroup = new THREE.Group();
  srGroup.name = 'clia_sample_reagent';

  // SST sample rack
  const sRack = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.032, 0.08), steelMat);
  sRack.position.set(-0.26, 0.21, 0.13);
  srGroup.add(sRack);
  for (let i = 0; i < 4; i++) {
    const tx = -0.32 + i * 0.04;
    const t = new THREE.Mesh(new THREE.CylinderGeometry(0.011, 0.011, 0.095, 10), clearGlass);
    t.position.set(tx, 0.255, 0.13);
    const c = new THREE.Mesh(new THREE.CylinderGeometry(0.013, 0.013, 0.016, 10), sstYellow);
    c.position.set(tx, 0.306, 0.13);
    srGroup.add(t, c);
  }

  // Magnetic-bead reagent carousel
  const car = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.115, 0.048, 22), navyShell);
  car.position.set(-0.24, 0.218, -0.02);
  srGroup.add(car);
  for (let i = 0; i < 6; i++) {
    const a = (i * Math.PI * 2) / 6;
    const vial = new THREE.Mesh(
      new THREE.CylinderGeometry(0.018, 0.018, 0.068, 12),
      i % 2 === 0 ? tealAccent : cliaGlow
    );
    vial.position.set(-0.24 + Math.cos(a) * 0.068, 0.265, -0.02 + Math.sin(a) * 0.068);
    srGroup.add(vial);
  }

  registerInstrumentPart(root, srGroup, partsMeta.clia_sample_reagent, handles);

  // ── 4) 96-Well Reaction Microplate Shuttle (+Z) ──────────────────
  const plateGroup = new THREE.Group();
  plateGroup.name = 'clia_microplate_shuttle';

  const tray = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.02, 0.20), steelMat);
  tray.position.set(0.02, 0.205, 0.07);
  plateGroup.add(tray);

  const plate = new THREE.Mesh(
    new THREE.BoxGeometry(0.25, 0.028, 0.17),
    [
      clearGlass,
      clearGlass,
      new THREE.MeshBasicMaterial({ map: createCliaPlateTexture() }),
      clearGlass,
      clearGlass,
      clearGlass,
    ]
  );
  plate.position.set(0.02, 0.228, 0.07);
  plateGroup.add(plate);

  registerInstrumentPart(root, plateGroup, partsMeta.clia_microplate_shuttle, handles);

  // ── 5) 8-Channel Washer Head & Pipetting Arm (+Y) ────────────────
  const washGroup = new THREE.Group();
  washGroup.name = 'clia_washer_arm';

  const rail = new THREE.Mesh(new THREE.BoxGeometry(0.58, 0.032, 0.044), steelMat);
  rail.position.set(-0.04, 0.405, -0.06);
  washGroup.add(rail);

  const manifold = new THREE.Mesh(new THREE.BoxGeometry(0.20, 0.056, 0.052), navyShell);
  manifold.position.set(0.02, 0.365, 0.07);
  washGroup.add(manifold);

  // 8 parallel stainless wash needles
  for (let i = 0; i < 8; i++) {
    const n = new THREE.Mesh(new THREE.CylinderGeometry(0.004, 0.004, 0.08, 8), steelMat);
    n.position.set(-0.06 + i * 0.023, 0.305, 0.07);
    washGroup.add(n);
  }

  registerInstrumentPart(root, washGroup, partsMeta.clia_washer_arm, handles);

  // ── 6) Light-Tight Luminometer Chamber & PMT (+X, +Y) ────────────
  const lumGroup = new THREE.Group();
  lumGroup.name = 'clia_luminometer_pmt';

  const chamber = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.16, 0.18), rubberBlack);
  chamber.position.set(0.27, 0.275, -0.03);
  lumGroup.add(chamber);

  const pmtCyl = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.048, 0.12, 18), steelMat);
  pmtCyl.position.set(0.27, 0.385, -0.03);
  const pmtRing = new THREE.Mesh(new THREE.TorusGeometry(0.048, 0.008, 8, 22), cliaGlow);
  pmtRing.rotation.x = Math.PI / 2;
  pmtRing.position.set(0.27, 0.36, -0.03);
  lumGroup.add(pmtCyl, pmtRing);

  registerInstrumentPart(root, lumGroup, partsMeta.clia_luminometer_pmt, handles);

  // ── 7) Front Touchscreen — RLU / ng/mL (+X, +Z) ──────────────────
  const uiGroup = new THREE.Group();
  uiGroup.name = 'clia_front_screen';

  const bezel = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.14, 0.032), navyShell);
  bezel.position.set(0.21, 0.155, 0.29);
  bezel.rotation.x = -0.45;
  const lcd = new THREE.Mesh(
    new THREE.PlaneGeometry(0.29, 0.115),
    new THREE.MeshBasicMaterial({ map: createCliaScreenTexture() })
  );
  lcd.position.set(0.21, 0.16, 0.308);
  lcd.rotation.x = -0.45;
  uiGroup.add(bezel, lcd);

  registerInstrumentPart(root, uiGroup, partsMeta.clia_front_screen, handles);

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
