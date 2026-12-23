import * as THREE from 'three';
import type {
  Instrument3DAssembly,
  Instrument3DCameraPreset,
  Instrument3DPartHandle,
  Instrument3DPartMetadata,
} from '../../types/instrument3DModel';
import { countObjectTriangles, registerInstrumentPart } from '../instrument3DGlbLoader';

/**
 * Standard bilingual metadata for the 6 modular sub-assemblies of `generic_gc_ms`.
 */
export const partsMeta: Record<string, Instrument3DPartMetadata> = {
  gcms_base_transfer: {
    id: 'gcms_base_transfer',
    nameAr: 'الهيكل الرئيسي للوحدتين وخط النقل الحراري',
    nameEn: 'GC/MS Base & Transfer Line',
    roleAr:
      'يدعم وحدتي كروماتوغرافيا الغاز (يساراً) ومطياف الكتلة (يميناً) على قاعدة موحّدة، ويصل بينهما خط نقل حراري معدني معزول يحافظ على تطاير المركبات أثناء دخولها إلى مصدر التأين.',
    roleEn:
      'Supports the side-by-side GC oven (left) and MS vacuum chassis (right), linked by an insulated metallic heated transfer line preventing analyte condensation into the ion source.',
    specsAr: 'وحدتان متجاورتان • خط نقل حراري 280 °C • قاعدة عزل اهتزازات',
    specsEn: 'Side-by-Side Architecture • 280 °C Transfer Line • Rigid Plinth',
    accentHex: '#64748B',
    explodeOffset: [0, 0, 0],
  },
  gcms_oven_column: {
    id: 'gcms_oven_column',
    nameAr: 'باب فرن GC والعمود الشعري الملفوف',
    nameEn: 'Oven Door & Capillary Column',
    roleAr:
      'يعزل تجويف فرن العمود الحراري مع شاشة حرارة حية، ويضم داخله العمود الشعري الملفوف من السيليكا المنصهرة لفصل المركبات المتطايرة قبل انتقالها لمطياف الكتلة.',
    roleEn:
      'Seals the programmable GC column oven with live temperature readout and encloses the coiled fused-silica capillary column that separates volatile analytes prior to MS entry.',
    specsAr: 'عمود شعري 30 m • برمجة حرارة حتى 450 °C • باب معزول بشاشة OLED',
    specsEn: '30 m Capillary Column • Ramp to 450 °C • OLED Oven Door',
    accentHex: '#0D9488',
    explodeOffset: [-0.56, 0.04, 0.72],
  },
  gcms_als_tray: {
    id: 'gcms_als_tray',
    nameAr: 'برج الحقن التلقائي وصينية القوارير',
    nameEn: 'ALS Tower & Vial Tray',
    roleAr:
      'يسحب حجماً ميكروليترياً دقيقاً من قوارير العينات عبر المحقنة الآلية السريعة ويحقنه عمودياً عبر الحاجز المطاطي في مدخل التبخير بالغاز الحامل.',
    roleEn:
      'Automates high-precision microliter injections from the sample vial tray vertically into the heated split/splitless inlet septum.',
    specsAr: 'برج ALS أسطواني • صينية قوارير 2 mL • إبرة حقن دقيقة',
    specsEn: 'Cylindrical ALS Tower • 2 mL Vial Rack • Precision Syringe',
    accentHex: '#0284C7',
    explodeOffset: [-0.52, 0.56, 0.06],
  },
  gcms_ms_cover: {
    id: 'gcms_ms_cover',
    nameAr: 'غطاء غرفة التفريغ لمطياف الكتلة',
    nameEn: 'MS Vacuum Manifold Cover',
    roleAr:
      'يحمي حجرة التفريغ العالي وأقطاب مطياف الكتلة من الغبار والصدمات الميكانيكية ويوفر وصولاً سريعاً لأعمال الصيانة وتنظيف مصدر الأيونات.',
    roleEn:
      'Encloses the high-vacuum mass spectrometer manifold to shield sensitive quadrupole optics from dust and impact while allowing fast maintenance access.',
    specsAr: 'غطاء عالي الإحكام • مزاليج صيانة سريعة • نافذة مقياس التفريغ',
    specsEn: 'Vacuum Shroud • Quick-Release Latches • Gauge Viewport',
    accentHex: '#1E293B',
    explodeOffset: [0.54, 0.08, 0.76],
  },
  gcms_ei_quadrupole: {
    id: 'gcms_ei_quadrupole',
    nameAr: 'مصدر التأين الإلكتروني ومحلل الكتلة رباعي الأقطاب',
    nameEn: 'EI Ion Source & Quadrupole Rods',
    roleAr:
      'يقصف مصدر التأين الإلكتروني (EI 70 eV) المركبات المتطايرة لتوليد أيونات شظايا مميزة، ثم تفصلها أربعة قضبان معدنية متوازية (Quadrupole) بدقة حسب نسبة الكتلة إلى الشحنة (m/z).',
    roleEn:
      'The Electron Ionization (EI 70 eV) source fragments entering vapors into diagnostic ions, which four parallel precision quadrupole rods filter strictly by mass-to-charge ratio (m/z).',
    specsAr: 'تأين EI 70 eV • 4 قضبان معدنية متوازية • نطاق m/z 10–1050',
    specsEn: '70 eV EI Source • 4 Parallel Quadrupole Rods • m/z 10–1050',
    accentHex: '#F59E0B',
    explodeOffset: [0.66, 0.58, 0.08],
  },
  gcms_detector_pump: {
    id: 'gcms_detector_pump',
    nameAr: 'كاشف المضاعف الإلكتروني ومضخة التفريغ',
    nameEn: 'Detector & Turbomolecular/Roughing Pump',
    roleAr:
      'يضخّم كاشف المضاعف الإلكتروني الأيونات المفصولة لترسم طيف الكتلة، بينما تحافظ المضخة الجزيئية التوربينية ومضخة التفريغ الأولية على ضغط منخفض جداً (10⁻⁶ Torr).',
    roleEn:
      'The Electron Multiplier converts exiting ions into amplified mass-spectrum currents while the turbomolecular and roughing pumps sustain ultra-high vacuum (~10⁻⁶ Torr).',
    specsAr: 'مضاعف إلكتروني EM • مضخة توربينية + أولية • تفريغ 1.2×10⁻⁶ Torr',
    specsEn: 'Electron Multiplier • Turbo + Roughing Pump • 1.2×10⁻⁶ Torr',
    accentHex: '#14B8A6',
    explodeOffset: [0.58, -0.18, 0.14],
  },
};

export const cameraPreset: Instrument3DCameraPreset = {
  viewDirection: [1.85, 1.05, 3.35],
  fovDeg: 36,
  targetHeightFill: 0.64,
  usableHeightMarginFactor: 0.94,
  targetWidthFill: 0.88,
};

function createGcMsScreenTexture(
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
    ctx.fillText(title, 44, 50);
    ctx.fillStyle = '#f8fafc';
    ctx.font = 'bold 42px ui-monospace, monospace';
    ctx.fillText(primary, 44, 106);
    ctx.fillStyle = '#cbd5e1';
    ctx.font = '600 18px ui-monospace, monospace';
    ctx.fillText(sub, 44, 148);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  return tex;
}

/**
 * Standalone lazy-loaded procedural 3D model for `generic_gc_ms`.
 * Two horizontally paired benchtop modules (GC left + MS right) joined by a metallic heated transfer line.
 * Carefully controlled downward (-Y) pump offset to avoid floor/dock collision.
 */
export function build(): Instrument3DAssembly {
  const root = new THREE.Group();
  root.name = 'generic_gc_ms_procedural';
  const handles: Instrument3DPartHandle[] = [];

  const makeBodyMat = () =>
    new THREE.MeshStandardMaterial({ color: 0xe6ecf2, roughness: 0.42, metalness: 0.14 });
  const makeNavyMat = () =>
    new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.48, metalness: 0.3 });
  const makeSlateMat = () =>
    new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.52, metalness: 0.38 });
  const makeSteelMat = () =>
    new THREE.MeshStandardMaterial({ color: 0xd4dde8, roughness: 0.2, metalness: 0.9 });
  const makeBrassMat = () =>
    new THREE.MeshStandardMaterial({ color: 0xd4a44a, roughness: 0.26, metalness: 0.85 });
  const makeTealMat = () =>
    new THREE.MeshStandardMaterial({ color: 0x0d9488, roughness: 0.34, metalness: 0.26 });
  const makeAmberMat = () =>
    new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.32, metalness: 0.48 });

  const footH = 0.05;
  const gcX = -0.64;
  const gcW = 1.08;
  const gcH = 0.88;
  const gcD = 0.98;
  const gcTopY = footH + gcH; // 0.93

  const msX = 0.68;
  const msW = 1.00;
  const msH = 0.88;
  const msD = 0.96;

  // -------------------------------------------------------
  // 1. GC/MS BASE & HEATED TRANSFER LINE (FIXED)
  // -------------------------------------------------------
  const baseGroup = new THREE.Group();
  const footGeo = new THREE.CylinderGeometry(0.062, 0.07, footH, 12);
  const footMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.9 });
  [
    [-1.08, -0.36],
    [-0.22, -0.36],
    [-1.08, 0.36],
    [-0.22, 0.36],
    [0.28, -0.36],
    [1.08, -0.36],
    [0.28, 0.36],
    [1.08, 0.36],
  ].forEach(([fx, fz]) => {
    const f = new THREE.Mesh(footGeo, footMat);
    f.position.set(fx, footH / 2, fz);
    baseGroup.add(f);
  });

  // Left GC insulated oven shell (bottom, top, left, rear walls framing cavity)
  const gcBottom = new THREE.Mesh(new THREE.BoxGeometry(gcW, 0.08, gcD), makeSlateMat());
  gcBottom.position.set(gcX, footH + 0.04, 0);
  const gcTop = new THREE.Mesh(new THREE.BoxGeometry(gcW, 0.09, gcD), makeBodyMat());
  gcTop.position.set(gcX, gcTopY - 0.045, 0);
  const gcLeft = new THREE.Mesh(new THREE.BoxGeometry(0.09, gcH - 0.17, gcD), makeBodyMat());
  gcLeft.position.set(gcX - gcW / 2 + 0.045, footH + 0.08 + (gcH - 0.17) / 2, 0);
  const gcRight = new THREE.Mesh(new THREE.BoxGeometry(0.09, gcH - 0.17, gcD), makeBodyMat());
  gcRight.position.set(gcX + gcW / 2 - 0.045, footH + 0.08 + (gcH - 0.17) / 2, 0);
  const gcRear = new THREE.Mesh(new THREE.BoxGeometry(gcW - 0.18, gcH - 0.17, 0.24), makeBodyMat());
  gcRear.position.set(gcX, footH + 0.08 + (gcH - 0.17) / 2, -gcD / 2 + 0.12);

  // Oven cavity foil shroud & circular heater fan
  const foilBack = new THREE.Mesh(
    new THREE.PlaneGeometry(gcW - 0.2, gcH - 0.2),
    new THREE.MeshStandardMaterial({ color: 0x94a3b8, roughness: 0.36, metalness: 0.72 })
  );
  foilBack.position.set(gcX, footH + 0.44, -gcD / 2 + 0.25);
  const fanShroud = new THREE.Mesh(
    new THREE.CylinderGeometry(0.20, 0.20, 0.04, 20),
    makeSteelMat()
  );
  fanShroud.rotation.x = Math.PI / 2;
  fanShroud.position.set(gcX, footH + 0.44, -gcD / 2 + 0.27);
  const heaterRing = new THREE.Mesh(
    new THREE.TorusGeometry(0.25, 0.014, 8, 28),
    new THREE.MeshStandardMaterial({
      color: 0xf59e0b,
      emissive: 0xd97706,
      emissiveIntensity: 0.45,
      roughness: 0.35,
    })
  );
  heaterRing.position.set(gcX, footH + 0.44, -gcD / 2 + 0.28);

  // Right MS structural vacuum base plinth & dark internal chamber cradle
  const msBase = new THREE.Mesh(new THREE.BoxGeometry(msW, 0.12, msD), makeSlateMat());
  msBase.position.set(msX, footH + 0.06, 0);
  const msBackWall = new THREE.Mesh(
    new THREE.BoxGeometry(msW, msH - 0.12, 0.24),
    makeNavyMat()
  );
  msBackWall.position.set(msX, footH + 0.12 + (msH - 0.12) / 2, -msD / 2 + 0.12);
  const msMidShelf = new THREE.Mesh(
    new THREE.BoxGeometry(msW - 0.08, 0.055, msD - 0.24),
    makeSlateMat()
  );
  msMidShelf.position.set(msX, footH + 0.42, 0.12);
  const msTopPlate = new THREE.Mesh(
    new THREE.BoxGeometry(msW, 0.075, msD),
    makeBodyMat()
  );
  msTopPlate.position.set(msX, footH + msH - 0.0375, 0);

  // Subtle teal edge strips on both ends
  const endTrimGeo = new THREE.BoxGeometry(0.022, gcH - 0.08, gcD - 0.12);
  const trimL = new THREE.Mesh(endTrimGeo, makeTealMat());
  trimL.position.set(gcX - gcW / 2 - 0.008, footH + gcH / 2, 0);
  const trimR = new THREE.Mesh(endTrimGeo, makeTealMat());
  trimR.position.set(msX + msW / 2 + 0.008, footH + msH / 2, 0);

  // Heated Metallic Transfer Line bridging GC right wall directly into MS EI source
  const transferJacket = new THREE.Mesh(
    new THREE.CylinderGeometry(0.058, 0.058, 0.42, 16),
    makeSteelMat()
  );
  transferJacket.rotation.z = Math.PI / 2;
  transferJacket.position.set(0.04, footH + 0.62, -0.02);
  const transferBand = new THREE.Mesh(
    new THREE.CylinderGeometry(0.068, 0.068, 0.12, 16),
    makeAmberMat()
  );
  transferBand.rotation.z = Math.PI / 2;
  transferBand.position.set(0.04, footH + 0.62, -0.02);

  baseGroup.add(
    gcBottom,
    gcTop,
    gcLeft,
    gcRight,
    gcRear,
    foilBack,
    fanShroud,
    heaterRing,
    msBase,
    msBackWall,
    msMidShelf,
    msTopPlate,
    trimL,
    trimR,
    transferJacket,
    transferBand
  );
  registerInstrumentPart(root, baseGroup, partsMeta.gcms_base_transfer, handles);

  // -------------------------------------------------------
  // 2. OVEN DOOR & COILED CAPILLARY COLUMN (-X, +Z)
  // -------------------------------------------------------
  const ovenGroup = new THREE.Group();
  const doorPanel = new THREE.Mesh(
    new THREE.BoxGeometry(gcW - 0.04, gcH - 0.08, 0.058),
    makeBodyMat()
  );
  doorPanel.position.set(gcX, footH + 0.44, gcD / 2 + 0.025);
  const doorBezel = new THREE.Mesh(
    new THREE.BoxGeometry(gcW - 0.14, gcH - 0.18, 0.022),
    makeNavyMat()
  );
  doorBezel.position.set(gcX, footH + 0.44, gcD / 2 + 0.058);

  const gcScreen = new THREE.Mesh(
    new THREE.PlaneGeometry(0.62, 0.21),
    new THREE.MeshBasicMaterial({
      map: createGcMsScreenTexture('GC OVEN', '250.0 °C', 'He CARRIER: 1.2 mL/min', '#14b8a6'),
    })
  );
  gcScreen.position.set(gcX, footH + 0.56, gcD / 2 + 0.072);

  const gcLatch = new THREE.Mesh(
    new THREE.BoxGeometry(0.04, 0.24, 0.05),
    makeAmberMat()
  );
  gcLatch.position.set(gcX + gcW / 2 - 0.10, footH + 0.44, gcD / 2 + 0.072);

  // Coiled capillary column basket tucked directly behind the door inside oven cavity
  const colSteel = makeSteelMat();
  const polyimideMat = new THREE.MeshStandardMaterial({
    color: 0xd97706,
    roughness: 0.28,
    metalness: 0.78,
  });
  const cageRing = new THREE.Mesh(new THREE.TorusGeometry(0.24, 0.008, 8, 28), colSteel);
  cageRing.position.set(gcX, footH + 0.44, 0.12);
  ovenGroup.add(doorPanel, doorBezel, gcScreen, gcLatch, cageRing);
  for (let i = 0; i < 3; i++) {
    const winding = new THREE.Mesh(
      new THREE.TorusGeometry(0.20 + i * 0.015, 0.009, 8, 32),
      polyimideMat
    );
    winding.position.set(gcX, footH + 0.44, 0.09 + i * 0.02);
    ovenGroup.add(winding);
  }
  registerInstrumentPart(root, ovenGroup, partsMeta.gcms_oven_column, handles);

  // -------------------------------------------------------
  // 3. ALS AUTOSAMPLER TOWER & VIAL TRAY (-X, +Y)
  // -------------------------------------------------------
  const alsGroup = new THREE.Group();
  const alsX = gcX - 0.16;
  const alsZ = -0.06;

  // Inlet collar & cylindrical ALS tower
  const inletBase = new THREE.Mesh(
    new THREE.CylinderGeometry(0.11, 0.13, 0.10, 16),
    makeSteelMat()
  );
  inletBase.position.set(alsX, gcTopY + 0.05, alsZ);
  const alsTower = new THREE.Mesh(
    new THREE.CylinderGeometry(0.12, 0.125, 0.48, 18),
    makeBodyMat()
  );
  alsTower.position.set(alsX, gcTopY + 0.34, alsZ);
  const alsCap = new THREE.Mesh(
    new THREE.CylinderGeometry(0.115, 0.125, 0.08, 18),
    makeNavyMat()
  );
  alsCap.position.set(alsX, gcTopY + 0.62, alsZ);
  const alsRing = new THREE.Mesh(
    new THREE.CylinderGeometry(0.13, 0.13, 0.025, 18),
    makeTealMat()
  );
  alsRing.position.set(alsX, gcTopY + 0.54, alsZ);
  const syringeGlass = new THREE.Mesh(
    new THREE.CylinderGeometry(0.014, 0.014, 0.22, 10),
    new THREE.MeshPhysicalMaterial({ color: 0xe0f2fe, transparent: true, opacity: 0.72, roughness: 0.12 })
  );
  syringeGlass.position.set(alsX, gcTopY + 0.32, alsZ + 0.13);

  // Compact 9-vial sample tray (3×3) right beside the tower
  const trayX = gcX + 0.24;
  const trayZ = 0.16;
  const trayBase = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.048, 0.32), makeNavyMat());
  trayBase.position.set(trayX, gcTopY + 0.024, trayZ);
  alsGroup.add(inletBase, alsTower, alsCap, alsRing, syringeGlass, trayBase);

  const vialGeo = new THREE.CylinderGeometry(0.023, 0.023, 0.088, 10);
  const capGeo = new THREE.CylinderGeometry(0.025, 0.025, 0.02, 10);
  const vialMat = new THREE.MeshPhysicalMaterial({ color: 0xf1f5f9, transparent: true, opacity: 0.72, roughness: 0.1 });
  const capPalette = [0x0d9488, 0x0284c7, 0xf59e0b];
  for (let r = 0; r < 3; r++) {
    for (let c = 0; c < 3; c++) {
      const vx = trayX - 0.095 + c * 0.095;
      const vz = trayZ - 0.095 + r * 0.095;
      const v = new THREE.Mesh(vialGeo, vialMat);
      v.position.set(vx, gcTopY + 0.092, vz);
      const cap = new THREE.Mesh(
        capGeo,
        new THREE.MeshStandardMaterial({
          color: capPalette[(r * 3 + c) % capPalette.length],
          roughness: 0.34,
          metalness: 0.26,
        })
      );
      cap.position.set(vx, gcTopY + 0.144, vz);
      alsGroup.add(v, cap);
    }
  }
  registerInstrumentPart(root, alsGroup, partsMeta.gcms_als_tray, handles);

  // -------------------------------------------------------
  // 4. MS VACUUM MANIFOLD COVER (+X, +Z)
  // -------------------------------------------------------
  const coverGroup = new THREE.Group();
  const frontShroud = new THREE.Mesh(
    new THREE.BoxGeometry(msW - 0.04, msH - 0.14, 0.055),
    makeBodyMat()
  );
  frontShroud.position.set(msX, footH + 0.44, msD / 2 + 0.025);
  const shroudBezel = new THREE.Mesh(
    new THREE.BoxGeometry(msW - 0.14, msH - 0.26, 0.022),
    makeNavyMat()
  );
  shroudBezel.position.set(msX, footH + 0.44, msD / 2 + 0.056);

  const msScreen = new THREE.Mesh(
    new THREE.PlaneGeometry(0.60, 0.21),
    new THREE.MeshBasicMaterial({
      map: createGcMsScreenTexture('MS QUADRUPOLE', '1.2e-6 Torr', '70 eV EI • SCAN 35–550', '#f59e0b'),
    })
  );
  msScreen.position.set(msX, footH + 0.60, msD / 2 + 0.070);

  // Signature recessed viewport showing vacuum status bar
  const vacStrip = new THREE.Mesh(
    new THREE.BoxGeometry(msW - 0.16, 0.024, 0.018),
    makeTealMat()
  );
  vacStrip.position.set(msX, footH + 0.24, msD / 2 + 0.068);

  // Quick-release latches on MS cover
  const latchGeo = new THREE.BoxGeometry(0.036, 0.12, 0.04);
  const latchL = new THREE.Mesh(latchGeo, makeSteelMat());
  latchL.position.set(msX - msW / 2 + 0.09, footH + 0.44, msD / 2 + 0.068);
  const latchR = new THREE.Mesh(latchGeo, makeSteelMat());
  latchR.position.set(msX + msW / 2 - 0.09, footH + 0.44, msD / 2 + 0.068);

  coverGroup.add(frontShroud, shroudBezel, msScreen, vacStrip, latchL, latchR);
  registerInstrumentPart(root, coverGroup, partsMeta.gcms_ms_cover, handles);

  // -------------------------------------------------------
  // 5. EI ION SOURCE & 4 PARALLEL QUADRUPOLE RODS (+X, +Y)
  // -------------------------------------------------------
  const quadGroup = new THREE.Group();
  const qy = footH + 0.62;
  const qz = 0.02;

  // EI Ionization block positioned right where heated transfer line enters MS
  const eiBlock = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.18, 0.18), makeSteelMat());
  eiBlock.position.set(0.36, qy, qz);
  const filament = new THREE.Mesh(
    new THREE.CylinderGeometry(0.024, 0.024, 0.12, 10),
    new THREE.MeshStandardMaterial({
      color: 0xf59e0b,
      emissive: 0xea580c,
      emissiveIntensity: 0.85,
      roughness: 0.25,
    })
  );
  filament.position.set(0.36, qy, qz + 0.06);

  // Focusing ion lens plates between EI source & quadrupole rods
  const lensGeo = new THREE.CylinderGeometry(0.072, 0.072, 0.014, 16);
  lensGeo.rotateZ(Math.PI / 2);
  const lens1 = new THREE.Mesh(lensGeo, makeBrassMat());
  lens1.position.set(0.49, qy, qz);

  // Ceramic front/rear holding collars + 4 unmistakable parallel hyperbolic quadrupole rods
  const collarMat = new THREE.MeshStandardMaterial({ color: 0xf1f5f9, roughness: 0.45, metalness: 0.1 });
  const cGeo = new THREE.CylinderGeometry(0.095, 0.095, 0.032, 18);
  cGeo.rotateZ(Math.PI / 2);
  const c1 = new THREE.Mesh(cGeo, collarMat);
  c1.position.set(0.55, qy, qz);
  const c2 = new THREE.Mesh(cGeo, collarMat);
  c2.position.set(0.95, qy, qz);

  const rodGeo = new THREE.CylinderGeometry(0.024, 0.024, 0.46, 14);
  rodGeo.rotateZ(Math.PI / 2);
  const rodMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.12, metalness: 0.96 });
  const rOff = 0.048;
  [
    [rOff, rOff],
    [-rOff, rOff],
    [rOff, -rOff],
    [-rOff, -rOff],
  ].forEach(([dy, dz]) => {
    const rod = new THREE.Mesh(rodGeo, rodMat);
    rod.position.set(0.75, qy + dy, qz + dz);
    quadGroup.add(rod);
  });

  quadGroup.add(eiBlock, filament, lens1, c1, c2);
  registerInstrumentPart(root, quadGroup, partsMeta.gcms_ei_quadrupole, handles);

  // -------------------------------------------------------
  // 6. ELECTRON MULTIPLIER DETECTOR & TURBO/ROUGHING PUMP (+X, -Y safe)
  // -------------------------------------------------------
  const pumpGroup = new THREE.Group();

  // Electron multiplier horn capsule seated right behind quadrupole exit
  const emBody = new THREE.Mesh(
    new THREE.CylinderGeometry(0.068, 0.056, 0.16, 16),
    makeTealMat()
  );
  emBody.rotation.z = Math.PI / 2;
  emBody.position.set(1.06, footH + 0.62, 0.02);

  // Turbomolecular pump cylinder beneath MS mid-shelf
  const turboBody = new THREE.Mesh(
    new THREE.CylinderGeometry(0.145, 0.155, 0.24, 18),
    makeSteelMat()
  );
  turboBody.position.set(0.68, footH + 0.28, 0.04);
  const turboBand = new THREE.Mesh(
    new THREE.CylinderGeometry(0.162, 0.162, 0.032, 18),
    makeAmberMat()
  );
  turboBand.position.set(0.68, footH + 0.34, 0.04);

  // Compact lower roughing pump block beside turbo base (stays comfortably above y=0)
  const roughPump = new THREE.Mesh(
    new THREE.BoxGeometry(0.32, 0.22, 0.34),
    makeNavyMat()
  );
  roughPump.position.set(0.92, footH + 0.24, 0.12);

  // Vacuum foreline steel tube linking turbo pump to roughing pump
  const forelineCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0.78, footH + 0.20, 0.08),
    new THREE.Vector3(0.84, footH + 0.20, 0.12),
    new THREE.Vector3(0.90, footH + 0.22, 0.12),
  ]);
  const foreline = new THREE.Mesh(
    new THREE.TubeGeometry(forelineCurve, 8, 0.018, 8, false),
    makeSteelMat()
  );

  pumpGroup.add(emBody, turboBody, turboBand, roughPump, foreline);
  registerInstrumentPart(root, pumpGroup, partsMeta.gcms_detector_pump, handles);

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
