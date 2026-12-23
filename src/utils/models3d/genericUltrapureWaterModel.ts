import * as THREE from 'three';
import type {
  Instrument3DAssembly,
  Instrument3DCameraPreset,
  Instrument3DPartHandle,
  Instrument3DPartMetadata,
} from '../../types/instrument3DModel';
import { countObjectTriangles, registerInstrumentPart } from '../instrument3DGlbLoader';

export const partsMeta: Record<string, Instrument3DPartMetadata> = {
  upw_main_chassis: {
    id: 'upw_main_chassis',
    nameAr: 'الهيكل الرئيسي وصينية التنقيط السفلية',
    nameEn: 'Main Tower Chassis & Drip Tray',
    roleAr:
      'يحتضن مسار المياه الداخلي ومضخات التوزيع ضمن برج صيدلاني مدمج مع صينية تنقيط شبكية من الفولاذ المقاوم للصدأ أسفل مخرج الصب.',
    roleEn:
      'Sleek vertical pharmaceutical tower housing internal fluidics alongside a slatted stainless-steel drip tray beneath the dispensing zone.',
    specsAr: 'مياه Type 1 • ISO 3696 / ASTM D1193 • صينية قابلة للإزالة',
    specsEn: 'Type 1 Ultrapure • ISO 3696 / ASTM D1193 • Removable Tray',
    accentHex: '#0D9488',
    explodeOffset: [0, 0, 0],
  },
  upw_front_cover: {
    id: 'upw_front_cover',
    nameAr: 'الغطاء الأمامي المفصلي ولوحة الشاشة (18.2 MΩ·cm)',
    nameEn: 'Front Service Cover & Touchscreen',
    roleAr:
      'يتيح الوصول السريع لخراطيش التنقية وUV، ويعرض على شاشته الرقمية المقاومية النوعية القصوى 18.2 MΩ·cm ومستوى TOC ودرجة الحرارة.',
    roleEn:
      'Swings open for cartridge replacement while displaying live resistivity (18.2 MΩ·cm), TOC ppb, flow rate, and dispense volume.',
    specsAr: 'مقاومية 18.2 MΩ·cm • TOC < 2 ppb • شاشة لمس ملونة',
    specsEn: '18.2 MΩ·cm • TOC < 2 ppb • High-Contrast Touchscreen',
    accentHex: '#0284C7',
    explodeOffset: [0, 0.04, 0.56],
  },
  upw_ix_cartridges: {
    id: 'upw_ix_cartridges',
    nameAr: 'خراطيش التنقية بالتبادل الأيوني المزدوجة',
    nameEn: 'Twin Ion-Exchange Polishing Cartridges',
    roleAr:
      'تزيل بقايا الأيونات الذائبة عبر راتنجات تبادل أيوني فائقة النقاء للوصول إلى المقاومية النظرية القصوى للماء (18.2 MΩ·cm عند 25 °C).',
    roleEn:
      'High-capacity mixed-bed ion-exchange resin packs polish feed water to theoretical maximum resistivity of 18.2 MΩ·cm at 25 °C.',
    specsAr: 'راتنج مختلط مزدوج • توصيل سريع بدون أدوات • تتبع RFID',
    specsEn: 'Twin Mixed-Bed Packs • Tool-Free Lock • RFID Tracked',
    accentHex: '#06B6D4',
    explodeOffset: [-0.46, 0.34, 0.08],
  },
  upw_uv_pump: {
    id: 'upw_uv_pump',
    nameAr: 'وحدة الأكسدة الضوئية UV ومضخة التدوير',
    nameEn: '185/254 nm UV Module & Recirculation Pump',
    roleAr:
      'تؤكسد الجزيئات العضوية بأشعة 185 nm وتقضي على الميكروبات عند 254 nm بينما تحافظ المضخة على تدوير مستمر يمنع ركود الماء.',
    roleEn:
      'Dual-wavelength 185/254 nm UV lamp oxidizes trace organics and sterilizes recirculating water pumped continuously through the polishing loop.',
    specsAr: 'مصباح UV 185/254 nm • تدوير مستمر • انخفاض TOC',
    specsEn: '185/254 nm UV Chamber • Continuous Recirc • Ultra-Low TOC',
    accentHex: '#8B5CF6',
    explodeOffset: [0.02, 0.44, 0.06],
  },
  upw_dispenser_arm: {
    id: 'upw_dispenser_arm',
    nameAr: 'ذراع التوزيع المفصلية ومقبض الصب',
    nameEn: 'Articulated Dispenser Arm & Handpiece',
    roleAr:
      'تمتد بمرونة لملء الدوارق والأوعية المختلفة الأحجام مع مقبض توزيع يدوي يوفّر تدفقاً دقيقاً بالقطرة أو الحجم المبرمج.',
    roleEn:
      'Flexible articulated arm positions the ergonomic trigger handpiece cleanly over flasks for drop-by-drop or volumetric dispensing.',
    specsAr: 'ذراع مفصلية 360° • تحكم بالقطرة والحجم • صب مريح',
    specsEn: '360° Articulated Arm • Volumetric & Drop Control • Ergonomic',
    accentHex: '#64748B',
    explodeOffset: [0.46, 0.34, 0.14],
  },
  upw_pou_filter: {
    id: 'upw_pou_filter',
    nameAr: 'مرشح نقطة الاستخدام النهائي 0.22 µm',
    nameEn: 'Point-of-Use 0.22 µm Final Membrane Filter',
    roleAr:
      'يشكّل الحاجز النهائي لإزالة الجسيمات والبكتيريا الدقيقة قبل خروج الماء فائق النقاء مباشرة إلى وعاء التحليل الحساس.',
    roleEn:
      'Final sterilizing 0.22 µm capsule membrane removes bacteria and particulates immediately prior to dispensing ultrapure water.',
    specsAr: 'مسامية 0.22 µm • معقم نهائي • توصيل Luer/Quick-Fit',
    specsEn: '0.22 µm Sterilizing Grade • Low Extractables • Quick-Fit',
    accentHex: '#14B8A6',
    explodeOffset: [0.46, 0.08, 0.44],
  },
};

export const cameraPreset: Instrument3DCameraPreset = {
  viewDirection: [1.95, 0.98, 2.95],
  fovDeg: 36,
  targetHeightFill: 0.66,
  usableHeightMarginFactor: 0.94,
  targetWidthFill: 0.86,
};

function createUpwScreenTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#061a24';
    ctx.fillRect(0, 0, 512, 256);
    ctx.strokeStyle = '#06b6d4';
    ctx.lineWidth = 4;
    ctx.strokeRect(8, 8, 496, 240);
    ctx.fillStyle = '#06b6d4';
    ctx.fillRect(18, 18, 12, 220);

    ctx.fillStyle = '#94a3b8';
    ctx.font = 'bold 20px ui-monospace, monospace';
    ctx.fillText('ULTRAPURE WATER • TYPE 1', 44, 48);

    ctx.fillStyle = '#e0f2fe';
    ctx.font = 'bold 64px ui-monospace, monospace';
    ctx.fillText('18.2', 44, 128);
    ctx.fillStyle = '#22d3ee';
    ctx.font = 'bold 34px ui-monospace, monospace';
    ctx.fillText('MΩ·cm', 240, 124);

    ctx.fillStyle = '#2dd4bf';
    ctx.font = 'bold 28px ui-monospace, monospace';
    ctx.fillText('TOC < 2 ppb', 44, 182);

    ctx.fillStyle = '#cbd5e1';
    ctx.font = '600 19px ui-monospace, monospace';
    ctx.fillText('25.0 °C  •  0.22 µm  •  READY', 44, 224);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  return tex;
}

export function build(): Instrument3DAssembly {
  const root = new THREE.Group();
  root.name = 'generic_ultrapure_water_procedural';
  const handles: Instrument3DPartHandle[] = [];

  const bodyMat = new THREE.MeshStandardMaterial({ color: 0xf1f5f9, roughness: 0.3, metalness: 0.14 });
  const silverMat = new THREE.MeshStandardMaterial({ color: 0xcbd5e1, roughness: 0.24, metalness: 0.72 });
  const navyMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.44, metalness: 0.3 });
  const slateMat = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.48, metalness: 0.36 });
  const steelMat = new THREE.MeshStandardMaterial({ color: 0xd4dde8, roughness: 0.16, metalness: 0.92 });
  const aquaMat = new THREE.MeshStandardMaterial({ color: 0x06b6d4, roughness: 0.26, metalness: 0.26 });
  const tealMat = new THREE.MeshStandardMaterial({ color: 0x0d9488, roughness: 0.3, metalness: 0.24 });
  const uvGlowMat = new THREE.MeshStandardMaterial({
    color: 0xc4b5fd,
    emissive: 0x7c3aed,
    emissiveIntensity: 0.48,
    roughness: 0.2,
  });
  const rubberMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.92 });

  const footH = 0.04;

  // 1. MAIN TOWER CHASSIS & DRIP TRAY (FIXED)
  const chassis = new THREE.Group();
  [
    [-0.44, -0.32],
    [0.44, -0.32],
    [-0.44, 0.32],
    [0.44, 0.32],
  ].forEach(([fx, fz]) => {
    const f = new THREE.Mesh(new THREE.CylinderGeometry(0.052, 0.06, footH, 12), rubberMat);
    f.position.set(fx, footH / 2, fz);
    chassis.add(f);
  });

  // Main slim rear tower leaving interior open behind removable front cover
  const rearTower = new THREE.Mesh(new THREE.BoxGeometry(0.84, 1.32, 0.34), bodyMat);
  rearTower.position.set(-0.20, footH + 0.66, -0.20);
  const leftSide = new THREE.Mesh(new THREE.BoxGeometry(0.08, 1.32, 0.68), silverMat);
  leftSide.position.set(-0.58, footH + 0.66, -0.02);
  const rightSide = new THREE.Mesh(new THREE.BoxGeometry(0.08, 1.32, 0.68), silverMat);
  rightSide.position.set(0.18, footH + 0.66, -0.02);
  const baseSlab = new THREE.Mesh(new THREE.BoxGeometry(0.86, 0.10, 0.72), navyMat);
  baseSlab.position.set(-0.20, footH + 0.05, 0);
  const topCap = new THREE.Mesh(new THREE.BoxGeometry(0.88, 0.06, 0.74), aquaMat);
  topCap.position.set(-0.20, footH + 1.35, -0.02);

  // Extended right drip tray under dispenser arm
  const dripTray = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.08, 0.60), navyMat);
  dripTray.position.set(0.46, footH + 0.04, 0.04);
  const trayGrate = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.018, 0.50), steelMat);
  trayGrate.position.set(0.46, footH + 0.088, 0.04);

  chassis.add(rearTower, leftSide, rightSide, baseSlab, topCap, dripTray, trayGrate);
  registerInstrumentPart(root, chassis, partsMeta.upw_main_chassis, handles);

  // 2. FRONT SERVICE COVER & TOUCHSCREEN (+Z)
  const coverGroup = new THREE.Group();
  const coverPlate = new THREE.Mesh(new THREE.BoxGeometry(0.76, 1.24, 0.05), bodyMat);
  coverPlate.position.set(-0.20, footH + 0.70, 0.34);
  const coverTrim = new THREE.Mesh(new THREE.BoxGeometry(0.78, 0.04, 0.06), aquaMat);
  coverTrim.position.set(-0.20, footH + 0.12, 0.34);
  const scrBezel = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.36, 0.04), navyMat);
  scrBezel.position.set(-0.20, footH + 1.02, 0.38);
  const scrFace = new THREE.Mesh(
    new THREE.PlaneGeometry(0.54, 0.27),
    new THREE.MeshBasicMaterial({ map: createUpwScreenTexture() })
  );
  scrFace.position.set(-0.20, footH + 1.02, 0.403);
  const logoStripe = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.05, 0.02), tealMat);
  logoStripe.position.set(-0.20, footH + 0.76, 0.372);
  coverGroup.add(coverPlate, coverTrim, scrBezel, scrFace, logoStripe);
  registerInstrumentPart(root, coverGroup, partsMeta.upw_front_cover, handles);

  // 3. TWIN ION-EXCHANGE POLISHING CARTRIDGES (-X, +Y)
  const ixGroup = new THREE.Group();
  [-0.36, -0.06].forEach((cx, i) => {
    const pack = new THREE.Mesh(
      new THREE.CylinderGeometry(0.115, 0.115, 0.68, 18),
      i === 0 ? aquaMat : tealMat
    );
    pack.position.set(cx, footH + 0.56, 0.08);
    const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.122, 0.122, 0.06, 18), navyMat);
    cap.position.set(cx, footH + 0.92, 0.08);
    ixGroup.add(pack, cap);
  });
  registerInstrumentPart(root, ixGroup, partsMeta.upw_ix_cartridges, handles);

  // 4. 185/254 nm UV MODULE & RECIRCULATION PUMP (+Y)
  const uvGroup = new THREE.Group();
  const uvShell = new THREE.Mesh(new THREE.CylinderGeometry(0.068, 0.068, 0.44, 16), steelMat);
  uvShell.position.set(-0.20, footH + 1.06, 0.08);
  const uvCore = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.036, 0.36, 12), uvGlowMat);
  uvCore.position.set(-0.20, footH + 1.06, 0.15);
  const pump = new THREE.Mesh(new THREE.CylinderGeometry(0.095, 0.095, 0.18, 16), slateMat);
  pump.rotation.z = Math.PI / 2;
  pump.position.set(-0.20, footH + 0.22, 0.10);
  uvGroup.add(uvShell, uvCore, pump);
  registerInstrumentPart(root, uvGroup, partsMeta.upw_uv_pump, handles);

  // 5. ARTICULATED DISPENSER ARM & HANDPIECE (+X, +Y)
  const armGroup = new THREE.Group();
  const pivotBase = new THREE.Mesh(new THREE.CylinderGeometry(0.048, 0.056, 0.16, 14), navyMat);
  pivotBase.position.set(0.24, footH + 1.12, 0.02);
  const armCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0.24, footH + 1.14, 0.02),
    new THREE.Vector3(0.46, footH + 1.24, 0.08),
    new THREE.Vector3(0.50, footH + 0.96, 0.10),
    new THREE.Vector3(0.48, footH + 0.80, 0.10),
  ]);
  const armTube = new THREE.Mesh(new THREE.TubeGeometry(armCurve, 18, 0.024, 10, false), steelMat);
  const handpiece = new THREE.Mesh(new THREE.CylinderGeometry(0.042, 0.036, 0.18, 14), aquaMat);
  handpiece.position.set(0.48, footH + 0.72, 0.10);
  const triggerBtn = new THREE.Mesh(new THREE.BoxGeometry(0.048, 0.08, 0.04), navyMat);
  triggerBtn.position.set(0.52, footH + 0.74, 0.10);
  armGroup.add(pivotBase, armTube, handpiece, triggerBtn);
  registerInstrumentPart(root, armGroup, partsMeta.upw_dispenser_arm, handles);

  // 6. POINT-OF-USE 0.22 µm FINAL MEMBRANE FILTER (+X, +Z)
  const pouGroup = new THREE.Group();
  const capsule = new THREE.Mesh(new THREE.CylinderGeometry(0.068, 0.058, 0.18, 18), bodyMat);
  capsule.position.set(0.48, footH + 0.56, 0.10);
  const band = new THREE.Mesh(new THREE.CylinderGeometry(0.072, 0.072, 0.036, 18), tealMat);
  band.position.set(0.48, footH + 0.58, 0.10);
  const nozzle = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.01, 0.09, 10), steelMat);
  nozzle.position.set(0.48, footH + 0.44, 0.10);
  pouGroup.add(capsule, band, nozzle);
  registerInstrumentPart(root, pouGroup, partsMeta.upw_pou_filter, handles);

  root.updateMatrixWorld(true);
  const boundingBox = new THREE.Box3().setFromObject(root);
  const triangleCount = countObjectTriangles(root);

  return { root, parts: handles, source: 'procedural', triangleCount, boundingBox };
}
