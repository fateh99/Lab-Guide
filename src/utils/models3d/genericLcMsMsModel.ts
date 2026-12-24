import * as THREE from 'three';
import type {
  Instrument3DAssembly,
  Instrument3DCameraPreset,
  Instrument3DPartHandle,
  Instrument3DPartMetadata,
} from '../../types/instrument3DModel';
import { countObjectTriangles, registerInstrumentPart } from '../instrument3DGlbLoader';

/**
 * Standard bilingual metadata for the 5 modular sub-assemblies of `generic_lc_ms_ms`.
 */
export const partsMeta: Record<string, Instrument3DPartMetadata> = {
  lcms_chassis_vacuum: {
    id: 'lcms_chassis_vacuum',
    nameAr: 'الهيكل المشترك وخزانة التفريغ',
    nameEn: 'System Chassis & MS Vacuum Housing',
    roleAr:
      'يوفر قاعدة صناعية ثقيلة موحّدة تجمع برج الكروماتوغرافيا السائلة (يساراً) وخزانة مطياف الكتلة الثلاثي رباعي الأقطاب (يميناً) مع عزل صوتي وحراري لمضخات التفريغ.',
    roleEn:
      'Provides a unified heavy-duty platform pairing the compact LC stack (left) with the Triple Quadrupole MS vacuum housing (right), including acoustic and thermal pump isolation.',
    specsAr: 'هيكل كحلي/فضي صناعي • عزل تفريغ عالي • تهوية خزانة خلفية',
    specsEn: 'Navy/Silver Industrial Frame • High-Vac Bay • Acoustic Isolation',
    accentHex: '#64748B',
    explodeOffset: [0, 0, 0],
  },
  lcms_lc_stack: {
    id: 'lcms_lc_stack',
    nameAr: 'صينية المذيبات ووحدات الضخ والحقن',
    nameEn: 'Solvent Tray, Pump & Autosampler Stack',
    roleAr:
      'تشكّل وحدة الفصل الكروماتوغرافي السائل (UHPLC/HPLC): قوارير المذيبات، مزيل الغازات، المضخة الثنائية عالية الضغط، وحاقن العينات الآلي المتصل مباشرةً بمسبار التأين.',
    roleEn:
      'Forms the front-end liquid chromatography separation stack: solvent tray and degasser, high-pressure binary pump, and autosampler routing eluent straight into the ESI probe.',
    specsAr: 'مضخة ثنائية حتى 1200 bar • صينية 4 مذيبات • حاقن مبرد',
    specsEn: '1200 bar Binary Pump • 4-Bottle Tray • Cooled Autosampler',
    accentHex: '#0284C7',
    explodeOffset: [-0.64, 0.44, 0.08],
  },
  lcms_esi_source: {
    id: 'lcms_esi_source',
    nameAr: 'حجرة التأين بالرذاذ الإلكتروني (ESI / APCI)',
    nameEn: 'ESI / APCI Ion Source Chamber',
    roleAr:
      'تحوّل السائل الخارج من عمود LC إلى رذاذ أيونات غازية عبر مسبار شعري فائق الجهد الكهربائي وغاز نيتروجين لتجفيف القطرات قبل سحب الأيونات إلى داخل حجرة التفريغ.',
    roleEn:
      'Converts LC liquid effluent into gas-phase ions via a high-voltage capillary ESI spray probe and heated nitrogen desolvation gas prior to sampling into the vacuum stage.',
    specsAr: 'مسبار شعري ESI • نافذة رذاذ زجاجية • جهد حتى ±6 kV',
    specsEn: 'ESI Spray Probe • Viewing Window • Up to ±6 kV Spray',
    accentHex: '#F59E0B',
    explodeOffset: [0, 0.02, 0.86],
  },
  lcms_triple_quad: {
    id: 'lcms_triple_quad',
    nameAr: 'مصفوفة الأقطاب الرباعية الترادفية (Q1 / Q2 / Q3)',
    nameEn: 'Q1, Q2 Collision Cell & Q3 Quadrupoles',
    roleAr:
      'قلب تقنية LC-MS/MS الترادفية؛ ينتقي Q1 الأيون الأب (Precursor)، ويكسّره Q2 بغاز التصادم (N₂/Ar) إلى أيونات شظايا، ثم ينتقي Q3 الأيون الابن (Product) لنمط MRM الفائق الحساسية.',
    roleEn:
      'The Triple Quadrupole tandem core: Q1 selects precursor ions, Q2 fragments them inside a gas-filled collision cell, and Q3 filters product ions for ultra-selective MRM quantification.',
    specsAr: '3 مصفوفات قضبان متتالية • خلية تصادم N₂ • نمط MRM عالي الحساسية',
    specsEn: '3 Sequential Rod Arrays • N₂ Collision Cell • MRM Sensitivity',
    accentHex: '#14B8A6',
    explodeOffset: [0.64, 0.62, 0.06],
  },
  lcms_cover_detector: {
    id: 'lcms_cover_detector',
    nameAr: 'غطاء المطياف وكاشف الأيونات',
    nameEn: 'MS Cover & Ion Detector',
    roleAr:
      'يجمع بين الغطاء الخارجي الفاخر بشاشة الحالة الرقمية وكاشف الأيونات (Electron Multiplier / Conversion Dynode) الذي يستقبل الأيونات المنتقاة من Q3 ويحوّلها لإشارات رقمية فائقة الدقة.',
    roleEn:
      'Pairs the sculpted industrial MS facade and status OLED with the rear off-axis conversion dynode and electron multiplier detector converting Q3 ions into ppt-level MRM chromatograms.',
    specsAr: 'كاشف دينود + مضاعف إلكتروني • حساسية fg/ppt • شاشة MRM حية',
    specsEn: 'Conversion Dynode / EM • Sub-ppt MRM • Live OLED Status',
    accentHex: '#0D9488',
    explodeOffset: [0.72, 0.08, 0.72],
  },
};

export const cameraPreset: Instrument3DCameraPreset = {
  viewDirection: [1.75, 0.98, 3.55],
  fovDeg: 36,
  targetHeightFill: 0.64,
  usableHeightMarginFactor: 0.94,
  targetWidthFill: 0.88,
};

function createLcMsDisplayTexture(
  title: string,
  primary: string,
  sub: string,
  accent: string
): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 176;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#07111d';
    ctx.fillRect(0, 0, 512, 176);
    ctx.strokeStyle = accent;
    ctx.lineWidth = 4;
    ctx.strokeRect(8, 8, 496, 160);
    ctx.fillStyle = accent;
    ctx.fillRect(20, 22, 10, 132);
    ctx.fillStyle = '#94a3b8';
    ctx.font = 'bold 20px ui-monospace, monospace';
    ctx.fillText(title, 44, 48);
    ctx.fillStyle = '#f8fafc';
    ctx.font = 'bold 40px ui-monospace, monospace';
    ctx.fillText(primary, 44, 102);
    ctx.fillStyle = '#2dd4bf';
    ctx.font = '600 18px ui-monospace, monospace';
    ctx.fillText(sub, 44, 146);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  return tex;
}

/**
 * Standalone lazy-loaded procedural 3D model for `generic_lc_ms_ms`.
 * Left compact UHPLC stack + right flagship Triple Quadrupole MS cabinet with prominent front ESI source
 * and 3 sequential Q1 / Q2 / Q3 quadrupole rod arrays inside.
 */
export function build(): Instrument3DAssembly {
  const root = new THREE.Group();
  root.name = 'generic_lc_ms_ms_procedural';
  const handles: Instrument3DPartHandle[] = [];

  const makeSilverMat = () =>
    new THREE.MeshStandardMaterial({ color: 0xdbe3ec, roughness: 0.34, metalness: 0.42 });
  const makeNavyMat = () =>
    new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.46, metalness: 0.34 });
  const makeDeepBlueMat = () =>
    new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.44, metalness: 0.3 });
  const makeSteelMat = () =>
    new THREE.MeshStandardMaterial({ color: 0xd4dde8, roughness: 0.18, metalness: 0.92 });
  const makeGoldMat = () =>
    new THREE.MeshStandardMaterial({ color: 0xd9a243, roughness: 0.28, metalness: 0.82 });
  const makeTealMat = () =>
    new THREE.MeshStandardMaterial({ color: 0x0d9488, roughness: 0.28, metalness: 0.32 });
  const makeRoyalBlueMat = () =>
    new THREE.MeshStandardMaterial({ color: 0x0284c7, roughness: 0.3, metalness: 0.3 });

  const footH = 0.055;
  const lcX = -0.86;
  const lcW = 0.82;
  const lcD = 0.90;

  const msX = 0.50;
  const msW = 1.44;
  const msH = 1.32;
  const msD = 1.04;

  // -------------------------------------------------------
  // 1. UNIFIED SYSTEM CHASSIS & MS VACUUM HOUSING (FIXED)
  // -------------------------------------------------------
  const chassisGroup = new THREE.Group();
  const footGeo = new THREE.CylinderGeometry(0.068, 0.078, footH, 14);
  const footMat = new THREE.MeshStandardMaterial({ color: 0x090d16, roughness: 0.9 });
  [
    [-1.16, -0.34],
    [-0.56, -0.34],
    [-1.16, 0.34],
    [-0.56, 0.34],
    [-0.08, -0.38],
    [1.10, -0.38],
    [-0.08, 0.38],
    [1.10, 0.38],
  ].forEach(([fx, fz]) => {
    const f = new THREE.Mesh(footGeo, footMat);
    f.position.set(fx, footH / 2, fz);
    chassisGroup.add(f);
  });

  // Left LC structural plinth pad
  const lcPlinth = new THREE.Mesh(new THREE.BoxGeometry(lcW, 0.08, lcD), makeDeepBlueMat());
  lcPlinth.position.set(lcX, footH + 0.04, 0);

  // Right flagship Triple Quadrupole cabinet chassis (open front bay for Q1/Q2/Q3)
  const msPlinth = new THREE.Mesh(new THREE.BoxGeometry(msW, 0.14, msD), makeNavyMat());
  msPlinth.position.set(msX, footH + 0.07, 0);
  const msRear = new THREE.Mesh(new THREE.BoxGeometry(msW, msH - 0.14, 0.28), makeNavyMat());
  msRear.position.set(msX, footH + 0.14 + (msH - 0.14) / 2, -msD / 2 + 0.14);
  const msTop = new THREE.Mesh(new THREE.BoxGeometry(msW, 0.11, msD), makeSilverMat());
  msTop.position.set(msX, footH + msH - 0.055, 0);
  const msLeftWall = new THREE.Mesh(
    new THREE.BoxGeometry(0.11, msH - 0.25, msD - 0.28),
    makeDeepBlueMat()
  );
  msLeftWall.position.set(msX - msW / 2 + 0.055, footH + 0.14 + (msH - 0.25) / 2, 0.14);
  const msRightWall = new THREE.Mesh(
    new THREE.BoxGeometry(0.11, msH - 0.25, msD - 0.28),
    makeSilverMat()
  );
  msRightWall.position.set(msX + msW / 2 - 0.055, footH + 0.14 + (msH - 0.25) / 2, 0.14);

  // Internal vacuum manifold shelf splitting lower turbo-pump bay from upper Q1-Q2-Q3 rail
  const vacShelf = new THREE.Mesh(
    new THREE.BoxGeometry(msW - 0.22, 0.06, msD - 0.30),
    new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.48, metalness: 0.44 })
  );
  vacShelf.position.set(msX, footH + 0.62, 0.12);

  // Visible twin turbo-pump cylinders tucked cleanly in lower vacuum bay
  const turboGeo = new THREE.CylinderGeometry(0.135, 0.145, 0.28, 18);
  const t1 = new THREE.Mesh(turboGeo, makeSteelMat());
  t1.position.set(msX - 0.26, footH + 0.34, 0.06);
  const t2 = new THREE.Mesh(turboGeo, makeSteelMat());
  t2.position.set(msX + 0.22, footH + 0.34, 0.06);

  // Signature turquoise accent blade running along outer right & top edge
  const msSideTrim = new THREE.Mesh(
    new THREE.BoxGeometry(0.028, msH - 0.16, msD - 0.14),
    makeTealMat()
  );
  msSideTrim.position.set(msX + msW / 2 + 0.012, footH + msH / 2, 0);

  // Lower ventilation louvres inside chassis front base
  for (let i = 0; i < 4; i++) {
    const slat = new THREE.Mesh(
      new THREE.BoxGeometry(msW - 0.34, 0.02, 0.022),
      makeSilverMat()
    );
    slat.position.set(msX, footH + 0.22 + i * 0.08, msD / 2 - 0.04);
    chassisGroup.add(slat);
  }

  chassisGroup.add(
    lcPlinth,
    msPlinth,
    msRear,
    msTop,
    msLeftWall,
    msRightWall,
    vacShelf,
    t1,
    t2,
    msSideTrim
  );
  registerInstrumentPart(root, chassisGroup, partsMeta.lcms_chassis_vacuum, handles);

  // -------------------------------------------------------
  // 2. LEFT UHPLC STACK: SOLVENT TRAY, PUMP & AUTOSAMPLER (-X, +Y)
  // -------------------------------------------------------
  const lcGroup = new THREE.Group();
  const baseY = footH + 0.08;

  // Binary High-Pressure Pump (bottom module)
  const pumpBox = new THREE.Mesh(new THREE.BoxGeometry(lcW - 0.06, 0.36, lcD - 0.08), makeSilverMat());
  pumpBox.position.set(lcX, baseY + 0.18, 0);
  const pumpFace = new THREE.Mesh(new THREE.BoxGeometry(lcW - 0.12, 0.28, 0.036), makeNavyMat());
  pumpFace.position.set(lcX, baseY + 0.18, lcD / 2 - 0.03);
  const pumpScreen = new THREE.Mesh(
    new THREE.PlaneGeometry(0.42, 0.13),
    new THREE.MeshBasicMaterial({
      map: createLcMsDisplayTexture('UHPLC PUMP', '1200 bar', 'BINARY • 0.45 mL/min', '#0284c7'),
    })
  );
  pumpScreen.position.set(lcX + 0.08, baseY + 0.19, lcD / 2 - 0.008);
  const headGeo = new THREE.CylinderGeometry(0.044, 0.044, 0.055, 14);
  headGeo.rotateX(Math.PI / 2);
  const hA = new THREE.Mesh(headGeo, makeSteelMat());
  hA.position.set(lcX - 0.22, baseY + 0.22, lcD / 2 + 0.01);
  const hB = new THREE.Mesh(headGeo, makeSteelMat());
  hB.position.set(lcX - 0.22, baseY + 0.12, lcD / 2 + 0.01);

  // Cooled Autosampler (middle module)
  const asBox = new THREE.Mesh(new THREE.BoxGeometry(lcW - 0.06, 0.42, lcD - 0.08), makeSilverMat());
  asBox.position.set(lcX, baseY + 0.58, 0);
  const asFace = new THREE.Mesh(new THREE.BoxGeometry(lcW - 0.12, 0.34, 0.036), makeDeepBlueMat());
  asFace.position.set(lcX, baseY + 0.58, lcD / 2 - 0.03);
  const asWindow = new THREE.Mesh(
    new THREE.BoxGeometry(0.44, 0.20, 0.018),
    new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.32,
      roughness: 0.08,
      depthWrite: false,
    })
  );
  asWindow.position.set(lcX, baseY + 0.58, lcD / 2 - 0.008);

  // Column Oven / Degasser (top module)
  const colBox = new THREE.Mesh(new THREE.BoxGeometry(lcW - 0.06, 0.26, lcD - 0.08), makeDeepBlueMat());
  colBox.position.set(lcX, baseY + 0.94, 0);
  const colAccent = new THREE.Mesh(
    new THREE.BoxGeometry(lcW - 0.04, 0.032, lcD - 0.06),
    makeRoyalBlueMat()
  );
  colAccent.position.set(lcX, baseY + 1.07, 0);

  // Solvent Tray & 4 glass mobile-phase bottles seated atop the LC stack
  const trayTopY = baseY + 1.09;
  const trayBase = new THREE.Mesh(new THREE.BoxGeometry(lcW - 0.02, 0.055, lcD - 0.04), makeNavyMat());
  trayBase.position.set(lcX, trayTopY + 0.0275, 0);
  lcGroup.add(pumpBox, pumpFace, pumpScreen, hA, hB, asBox, asFace, asWindow, colBox, colAccent, trayBase);

  const bottleGeo = new THREE.CylinderGeometry(0.082, 0.082, 0.28, 16);
  const capGeo = new THREE.CylinderGeometry(0.036, 0.04, 0.048, 12);
  const bottleColors = [0xfef3c7, 0xe0f2fe, 0xfef3c7, 0xe0f2fe];
  const capColors = [0x0d9488, 0x0284c7, 0xf59e0b, 0x6366f1];
  [
    [-0.18, -0.18],
    [0.18, -0.18],
    [-0.18, 0.18],
    [0.18, 0.18],
  ].forEach(([bxOff, bzOff], i) => {
    const b = new THREE.Mesh(
      bottleGeo,
      new THREE.MeshStandardMaterial({
        color: bottleColors[i],
        transparent: true,
        opacity: 0.72,
        roughness: 0.12,
      })
    );
    b.position.set(lcX + bxOff, trayTopY + 0.195, bzOff);
    const cap = new THREE.Mesh(
      capGeo,
      new THREE.MeshStandardMaterial({ color: capColors[i], roughness: 0.32, metalness: 0.24 })
    );
    cap.position.set(lcX + bxOff, trayTopY + 0.355, bzOff);
    lcGroup.add(b, cap);
  });

  // Stainless steel UHPLC capillary line sweeping right into ESI source inlet
  const capCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(lcX + lcW / 2 - 0.02, baseY + 0.88, 0.24),
    new THREE.Vector3(-0.34, baseY + 0.84, 0.44),
    new THREE.Vector3(-0.18, baseY + 0.80, 0.56),
  ]);
  const capTube = new THREE.Mesh(
    new THREE.TubeGeometry(capCurve, 12, 0.009, 6, false),
    makeSteelMat()
  );
  lcGroup.add(capTube);

  registerInstrumentPart(root, lcGroup, partsMeta.lcms_lc_stack, handles);

  // -------------------------------------------------------
  // 3. PROMINENT FRONT ESI / APCI ION SOURCE CHAMBER (+Z)
  // -------------------------------------------------------
  const esiGroup = new THREE.Group();
  const esiX = -0.02;
  const esiY = footH + 0.86;
  const esiZ = msD / 2 + 0.18;

  // Heavy anodized cylindrical spray chamber protruding prominently from front-left of QQQ
  const esiHousing = new THREE.Mesh(
    new THREE.CylinderGeometry(0.20, 0.22, 0.28, 22),
    makeNavyMat()
  );
  esiHousing.rotation.x = Math.PI / 2;
  esiHousing.position.set(esiX, esiY, esiZ - 0.04);

  // Transparent tinted spray viewing dome
  const esiWindow = new THREE.Mesh(
    new THREE.CylinderGeometry(0.15, 0.15, 0.06, 20),
    new THREE.MeshStandardMaterial({
      color: 0x0ea5e9,
      transparent: true,
      opacity: 0.42,
      roughness: 0.06,
      depthWrite: false,
    })
  );
  esiWindow.rotation.x = Math.PI / 2;
  esiWindow.position.set(esiX, esiY, esiZ + 0.10);

  // High-voltage amber safety ring surrounding spray chamber
  const hvRing = new THREE.Mesh(
    new THREE.TorusGeometry(0.185, 0.018, 10, 24),
    makeGoldMat()
  );
  hvRing.position.set(esiX, esiY, esiZ + 0.08);

  // Angled stainless ESI capillary spray probe mounted at top shoulder
  const probeBody = new THREE.Mesh(
    new THREE.CylinderGeometry(0.028, 0.036, 0.24, 12),
    makeSteelMat()
  );
  probeBody.position.set(esiX - 0.08, esiY + 0.22, esiZ - 0.02);
  probeBody.rotation.z = -0.32;
  const probeTip = new THREE.Mesh(
    new THREE.CylinderGeometry(0.008, 0.014, 0.10, 8),
    makeTealMat()
  );
  probeTip.position.set(esiX - 0.03, esiY + 0.10, esiZ - 0.02);
  probeTip.rotation.z = -0.32;

  // Faint lightweight cyan electrospray plume cone inside chamber (NO Bloom)
  const sprayPlume = new THREE.Mesh(
    new THREE.ConeGeometry(0.075, 0.14, 14),
    new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      emissive: 0x0284c7,
      emissiveIntensity: 0.72,
      transparent: true,
      opacity: 0.48,
      roughness: 0.15,
      depthWrite: false,
    })
  );
  sprayPlume.position.set(esiX + 0.02, esiY - 0.02, esiZ + 0.01);
  sprayPlume.rotation.z = 2.75;

  esiGroup.add(esiHousing, esiWindow, hvRing, probeBody, probeTip, sprayPlume);
  registerInstrumentPart(root, esiGroup, partsMeta.lcms_esi_source, handles);

  // -------------------------------------------------------
  // 4. TRIPLE QUADRUPOLE ARRAY: Q1, Q2 COLLISION CELL & Q3 (+X, +Y)
  // -------------------------------------------------------
  const qqGroup = new THREE.Group();
  const qY = footH + 0.90;
  const qZ = 0.02;

  // Shared stainless precision guide rail running underneath Q1-Q2-Q3
  const qRail = new THREE.Mesh(new THREE.BoxGeometry(1.12, 0.044, 0.20), makeNavyMat());
  qRail.position.set(msX - 0.02, qY - 0.115, qZ);
  qqGroup.add(qRail);

  const addQuadStage = (
    centerX: number,
    length: number,
    collarColor: number,
    isCollisionCell = false
  ) => {
    const collarGeo = new THREE.CylinderGeometry(0.088, 0.088, 0.028, 16);
    collarGeo.rotateZ(Math.PI / 2);
    const cMat = new THREE.MeshStandardMaterial({ color: collarColor, roughness: 0.36, metalness: 0.32 });
    const cL = new THREE.Mesh(collarGeo, cMat);
    cL.position.set(centerX - length / 2, qY, qZ);
    const cR = new THREE.Mesh(collarGeo, cMat);
    cR.position.set(centerX + length / 2, qY, qZ);
    qqGroup.add(cL, cR);

    const rodGeo = new THREE.CylinderGeometry(0.021, 0.021, length - 0.02, 12);
    rodGeo.rotateZ(Math.PI / 2);
    const rodMat = new THREE.MeshStandardMaterial({
      color: isCollisionCell ? 0xf5c469 : 0xe2e8f0,
      roughness: 0.14,
      metalness: 0.94,
    });
    const rOff = 0.044;
    [
      [rOff, rOff],
      [-rOff, rOff],
      [rOff, -rOff],
      [-rOff, -rOff],
    ].forEach(([dy, dz]) => {
      const rod = new THREE.Mesh(rodGeo, rodMat);
      rod.position.set(centerX, qY + dy, qZ + dz);
      qqGroup.add(rod);
    });

    if (isCollisionCell) {
      // Translucent gold-tinted pressurized N2 collision cell sleeve enclosing Q2 rods
      const cellSleeve = new THREE.Mesh(
        new THREE.CylinderGeometry(0.082, 0.082, length - 0.05, 16),
        new THREE.MeshStandardMaterial({
          color: 0xf59e0b,
          transparent: true,
          opacity: 0.3,
          roughness: 0.12,
          depthWrite: false,
        })
      );
      cellSleeve.rotation.z = Math.PI / 2;
      cellSleeve.position.set(centerX, qY, qZ);
      const n2Stub = new THREE.Mesh(
        new THREE.CylinderGeometry(0.014, 0.014, 0.08, 8),
        makeSteelMat()
      );
      n2Stub.position.set(centerX, qY + 0.11, qZ);
      qqGroup.add(cellSleeve, n2Stub);
    }
  };

  // 3 unmistakable sequential quadrupole stages (Q1 -> Q2 Collision Cell -> Q3)
  addQuadStage(msX - 0.38, 0.28, 0x0284c7, false); // Q1
  addQuadStage(msX - 0.02, 0.24, 0xd97706, true); // Q2 Collision Cell
  addQuadStage(msX + 0.34, 0.28, 0x0d9488, false); // Q3

  registerInstrumentPart(root, qqGroup, partsMeta.lcms_triple_quad, handles);

  // -------------------------------------------------------
  // 5. SCULPTED MS COVER & OFF-AXIS ION DETECTOR (+X, +Z)
  // -------------------------------------------------------
  const covDetGroup = new THREE.Group();

  // Upper flagship silver/navy front MS cover panel (offset slightly right to frame ESI source clearly)
  const frontCover = new THREE.Mesh(
    new THREE.BoxGeometry(msW - 0.38, msH - 0.56, 0.06),
    makeSilverMat()
  );
  frontCover.position.set(msX + 0.16, footH + 0.90, msD / 2 + 0.025);
  const coverInset = new THREE.Mesh(
    new THREE.BoxGeometry(msW - 0.48, msH - 0.68, 0.022),
    makeNavyMat()
  );
  coverInset.position.set(msX + 0.16, footH + 0.90, msD / 2 + 0.058);

  // Turquoise horizontal status light bar across MS cover
  const lightBar = new THREE.Mesh(
    new THREE.BoxGeometry(msW - 0.50, 0.026, 0.02),
    new THREE.MeshStandardMaterial({
      color: 0x2dd4bf,
      emissive: 0x0d9488,
      emissiveIntensity: 0.68,
      roughness: 0.22,
    })
  );
  lightBar.position.set(msX + 0.16, footH + 0.66, msD / 2 + 0.068);

  // Live MRM OLED readout display
  const lcmsScreen = new THREE.Mesh(
    new THREE.PlaneGeometry(0.68, 0.23),
    new THREE.MeshBasicMaterial({
      map: createLcMsDisplayTexture('TQ LC-MS/MS', 'MRM 312→184', 'Q1/Q2/Q3 • VAC 4.2e-6 Torr', '#14b8a6'),
    })
  );
  lcmsScreen.position.set(msX + 0.16, footH + 0.94, msD / 2 + 0.072);

  // Off-axis Ion Detector & Conversion Dynode cylinder tucked behind right end of Q3
  const detBody = new THREE.Mesh(
    new THREE.CylinderGeometry(0.088, 0.072, 0.20, 16),
    makeTealMat()
  );
  detBody.rotation.z = Math.PI / 2;
  detBody.position.set(msX + 0.58, footH + 0.90, 0.06);
  const dynodeCap = new THREE.Mesh(
    new THREE.CylinderGeometry(0.058, 0.058, 0.08, 12),
    makeGoldMat()
  );
  dynodeCap.rotation.x = Math.PI / 2;
  dynodeCap.position.set(msX + 0.60, footH + 0.90, -0.06);

  covDetGroup.add(frontCover, coverInset, lightBar, lcmsScreen, detBody, dynodeCap);
  registerInstrumentPart(root, covDetGroup, partsMeta.lcms_cover_detector, handles);

  root.updateMatrixWorld(true);
  const boundingBox = new THREE.Box3().setFromObject(root);
  const triangleCount = countObjectTriangles(root);

  return {
    root,
    parts: handles,
    source: 'procedural',
    triangleCount,
    boundingBox,
  };
}
