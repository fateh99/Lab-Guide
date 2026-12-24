import * as THREE from 'three';
import type {
  Instrument3DAssembly,
  Instrument3DCameraPreset,
  Instrument3DPartHandle,
  Instrument3DPartMetadata,
} from '../../types/instrument3DModel';
import { countObjectTriangles, registerInstrumentPart } from '../instrument3DGlbLoader';

export const partsMeta: Record<string, Instrument3DPartMetadata> = {
  ext_enclosure_base: {
    id: 'ext_enclosure_base',
    nameAr: 'الهيكل الرئيسي وقواعد تسخين التخمير والإذابة',
    nameEn: 'Main Enclosure & Heated Elution Base',
    roleAr:
      'جهاز استخلاص آلي للحمض النووي يضم حجرة محكمة وقواعد تسخين مدمجة لمراحل التحلّل (Lysis) والإذابة النهائية (Elution).',
    roleEn:
      'Compact benchtop automated nucleic acid extractor housing internal heated lysis and elution deck plates for magnetic-bead purification.',
    specsAr: 'هيكل أبيض/كحلي • قواعد تسخين مدمجة • لمسة فيروزية',
    specsEn: 'White/Navy Enclosure • Heated Lysis/Elution Deck',
    accentHex: '#1E293B',
    explodeOffset: [0, 0, 0],
  },
  ext_sliding_door: {
    id: 'ext_sliding_door',
    nameAr: 'الغطاء الأمامي/العلوي الشفاف المنزلق',
    nameEn: 'Translucent Safety Sliding Door',
    roleAr:
      'باب أمامي منزلق شبه شفاف يمنع التلوث المتبادل ويحمي المستخدم من مصباح التعقيم UV أثناء تشغيل دورات الاستخلاص.',
    roleEn:
      'Translucent sliding polycarbonate safety door shielding open reagent wells from aerosols and guarding UV-C decontamination cycles.',
    specsAr: 'باب منزلق شفاف • قفل أمان مع UV-C',
    specsEn: 'Sliding Translucent Door • UV-C Interlock',
    accentHex: '#38BDF8',
    explodeOffset: [0, 0.0, 0.24],
  },
  ext_deep_well_plates: {
    id: 'ext_deep_well_plates',
    nameAr: 'صواني الصفائح ذات الآبار العميقة (Lysis / Wash / Elution)',
    nameEn: 'Deep-Well Lysis/Wash/Elution Plates',
    roleAr:
      'صفائح 96 بئراً عميقة مملوءة بكواشف التحلّل والربط والغسيل والإذابة مرمّزة لونياً لتسريع تجهيز عينات DNA/RNA.',
    roleEn:
      'Color-coded 96-well deep-well reagent plates containing sequential lysis, binding, wash, and elution buffers.',
    specsAr: 'صفائح 96 بئراً عميقة • كواشف ملونة',
    specsEn: '96-Well Deep Plates • Lysis / Wash / Elute',
    accentHex: '#0D9488',
    explodeOffset: [-0.14, 0.04, 0.18],
  },
  ext_tip_comb: {
    id: 'ext_tip_comb',
    nameAr: 'أمشاط الأكمام البلاستيكية ذات الـ 96 رأساً',
    nameEn: '96-Tip Disposable Comb',
    roleAr:
      'مشط أكمام بلاستيكي شفاف يغلف قضبان المغناطيس المعدنية لمنع التماس المباشر مع الحمض النووي وضمان عدم انتقال التلوث بين الدفعات.',
    roleEn:
      'Disposable 96-tip plastic sleeve comb shielding magnetic rods from direct reagent contact and preventing cross-sample carryover.',
    specsAr: 'مشط 96 كمّاً • استخدام وحيد خالٍ من DNase/RNase',
    specsEn: '96-Tip Sleeve Comb • DNase/RNase-Free',
    accentHex: '#06B6D4',
    explodeOffset: [0, 0.14, 0.18],
  },
  ext_magnetic_head: {
    id: 'ext_magnetic_head',
    nameAr: 'مصفوفة قضبان المغناطيس ومحرك الحركة الرأسي',
    nameEn: 'Motorized Magnetic Rod Head & Stepper Drive',
    roleAr:
      'مصفوفة عمودية من قضبان المغناطيس عالية القوة (Neodymium) يحرّكها محرك خطوي لنقل الحبيبات المغناطيسية الحاملة لـ DNA/RNA بين الآبار.',
    roleEn:
      'Vertical neodymium magnetic rod array actuated by a precision stepper gantry transferring bound nucleic-acid beads across reagent wells.',
    specsAr: 'قضبان نيوديميوم • حركة خطوية دقيقة',
    specsEn: 'Magnetic Rod Array • Motorized Stepper Drive',
    accentHex: '#0284C7',
    explodeOffset: [0, 0.24, 0.0],
  },
  ext_uv_screen: {
    id: 'ext_uv_screen',
    nameAr: 'وحدة التعقيم بالأشعة فوق البنفسجية والشاشة اللمسية',
    nameEn: 'UV-C Decontamination Bar & Touchscreen',
    roleAr:
      'مصباح UV-C داخلي خافت لتعقيم الحجرة بين الجولات، وشاشة لمس أمامية تعرض تسلسل الخطوات (Lysis / Bind / Wash / Elute).',
    roleEn:
      'Internal UV-C LED decontamination bar eliminating residual nucleic acids alongside the touchscreen guiding Lysis/Bind/Wash/Elute steps.',
    specsAr: 'تعقيم UV-C • شاشة مراحل الاستخلاص',
    specsEn: 'UV-C Sanitizing Bar • Process Touchscreen',
    accentHex: '#8B5CF6',
    explodeOffset: [0.14, 0.02, 0.22],
  },
};

export const cameraPreset: Instrument3DCameraPreset = {
  viewDirection: [1.85, 1.05, 3.05],
  fovDeg: 36,
  targetHeightFill: 0.66,
  usableHeightMarginFactor: 0.94,
  targetWidthFill: 0.85,
};

function createDeepWellTexture(colorHex: string): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 176;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#e2e8f0';
    ctx.fillRect(0, 0, 256, 176);
    for (let r = 0; r < 6; r++) {
      for (let c = 0; c < 8; c++) {
        ctx.fillStyle = colorHex;
        ctx.beginPath();
        ctx.arc(22 + c * 30, 18 + r * 28, 9, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#64748b';
        ctx.lineWidth = 1.5;
        ctx.stroke();
      }
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

function createExtractorScreenTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 180;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#071522';
    ctx.fillRect(0, 0, 512, 180);
    ctx.strokeStyle = '#06b6d4';
    ctx.lineWidth = 5;
    ctx.strokeRect(6, 6, 500, 168);

    ctx.fillStyle = '#2dd4bf';
    ctx.font = 'bold 20px ui-monospace, monospace';
    ctx.fillText('DNA / RNA MAGNETIC EXTRACTOR', 22, 38);

    const steps = ['LYSIS', 'BIND', 'WASH', 'ELUTE'];
    steps.forEach((st, i) => {
      const x = 22 + i * 118;
      ctx.fillStyle = i === 1 ? '#06b6d4' : '#1e293b';
      ctx.fillRect(x, 62, 106, 48);
      ctx.fillStyle = '#f8fafc';
      ctx.font = 'bold 20px ui-monospace, monospace';
      ctx.fillText(st, x + 20, 94);
    });

    ctx.fillStyle = '#a78bfa';
    ctx.font = 'bold 22px ui-monospace, monospace';
    ctx.fillText('● UV READY  •  96 SAMPLES  •  18 min', 22, 148);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  return tex;
}

export function build(): Instrument3DAssembly {
  const root = new THREE.Group();
  root.name = 'generic_dna_rna_extractor_procedural';
  const handles: Instrument3DPartHandle[] = [];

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
  const steelMat = new THREE.MeshStandardMaterial({
    color: '#c2ccd6',
    roughness: 0.22,
    metalness: 0.86,
  });
  const rubberBlack = new THREE.MeshStandardMaterial({
    color: '#151e29',
    roughness: 0.85,
    metalness: 0.05,
  });
  const doorMat = new THREE.MeshStandardMaterial({
    color: '#cfeefa',
    transparent: true,
    opacity: 0.3,
    roughness: 0.08,
    metalness: 0.08,
    depthWrite: false,
  });
  const uvGlow = new THREE.MeshStandardMaterial({
    color: '#c4b5fd',
    emissive: '#7c3aed',
    emissiveIntensity: 0.55,
    roughness: 0.22,
  });
  const combPlastic = new THREE.MeshStandardMaterial({
    color: '#e0f7fa',
    transparent: true,
    opacity: 0.52,
    roughness: 0.2,
    metalness: 0.04,
    depthWrite: false,
  });

  // ── 1) Main Enclosure & Heated Elution Base (fixed) ──────────────
  const baseGroup = new THREE.Group();
  baseGroup.name = 'ext_enclosure_base';

  const footGeo = new THREE.CylinderGeometry(0.032, 0.036, 0.022, 14);
  for (const [fx, fz] of [
    [-0.31, -0.22],
    [0.31, -0.22],
    [-0.31, 0.22],
    [0.31, 0.22],
  ]) {
    const foot = new THREE.Mesh(footGeo, rubberBlack);
    foot.position.set(fx, 0.011, fz);
    baseGroup.add(foot);
  }

  const plinth = new THREE.Mesh(new THREE.BoxGeometry(0.74, 0.11, 0.56), navyShell);
  plinth.position.set(0, 0.075, 0);
  const deck = new THREE.Mesh(new THREE.BoxGeometry(0.72, 0.04, 0.52), steelMat);
  deck.position.set(0, 0.15, 0);
  const rear = new THREE.Mesh(new THREE.BoxGeometry(0.72, 0.44, 0.15), bodyWhite);
  rear.position.set(0, 0.39, -0.19);
  const sideL = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.44, 0.36), bodyWhite);
  sideL.position.set(-0.33, 0.39, 0.06);
  const sideR = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.44, 0.36), bodyWhite);
  sideR.position.set(0.33, 0.39, 0.06);
  const topCap = new THREE.Mesh(new THREE.BoxGeometry(0.72, 0.09, 0.52), bodyWhite);
  topCap.position.set(0, 0.625, -0.01);
  const topTrim = new THREE.Mesh(new THREE.BoxGeometry(0.73, 0.018, 0.53), tealAccent);
  topTrim.position.set(0, 0.672, -0.01);
  baseGroup.add(plinth, deck, rear, sideL, sideR, topCap, topTrim);

  registerInstrumentPart(root, baseGroup, partsMeta.ext_enclosure_base, handles);

  // ── 2) Translucent Safety Sliding Door (+Z) ──────────────────────
  const doorGroup = new THREE.Group();
  doorGroup.name = 'ext_sliding_door';

  const pane = new THREE.Mesh(new THREE.BoxGeometry(0.60, 0.40, 0.016), doorMat);
  pane.position.set(0, 0.37, 0.24);
  const handleBar = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.018, 0.024), tealAccent);
  handleBar.position.set(0, 0.19, 0.26);
  doorGroup.add(pane, handleBar);

  registerInstrumentPart(root, doorGroup, partsMeta.ext_sliding_door, handles);

  // ── 3) Deep-Well Lysis/Wash/Elution Plates (-X, +Z) ──────────────
  const plateGroup = new THREE.Group();
  plateGroup.name = 'ext_deep_well_plates';

  const colors = ['#38bdf8', '#2dd4bf', '#a78bfa'];
  colors.forEach((hex, idx) => {
    const tex = createDeepWellTexture(hex);
    const plate = new THREE.Mesh(
      new THREE.BoxGeometry(0.18, 0.062, 0.22),
      [
        combPlastic,
        combPlastic,
        new THREE.MeshBasicMaterial({ map: tex }),
        combPlastic,
        combPlastic,
        combPlastic,
      ]
    );
    plate.position.set(-0.20 + idx * 0.20, 0.20, 0.05);
    plateGroup.add(plate);
  });

  registerInstrumentPart(root, plateGroup, partsMeta.ext_deep_well_plates, handles);

  // ── 4) 96-Tip Disposable Comb (+Y, +Z) ───────────────────────────
  const combGroup = new THREE.Group();
  combGroup.name = 'ext_tip_comb';

  const combPlate = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.018, 0.22), combPlastic);
  combPlate.position.set(0.0, 0.335, 0.05);
  combGroup.add(combPlate);

  const tipGeo = new THREE.CylinderGeometry(0.006, 0.0035, 0.088, 6);
  for (let r = 0; r < 4; r++) {
    for (let c = 0; c < 4; c++) {
      const tip = new THREE.Mesh(tipGeo, combPlastic);
      tip.position.set(-0.06 + c * 0.04, 0.285, -0.02 + r * 0.048);
      combGroup.add(tip);
    }
  }

  registerInstrumentPart(root, combGroup, partsMeta.ext_tip_comb, handles);

  // ── 5) Motorized Magnetic Rod Head & Stepper Drive (+Y) ──────────
  const magGroup = new THREE.Group();
  magGroup.name = 'ext_magnetic_head';

  const rail = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.036, 0.048), steelMat);
  rail.position.set(0, 0.52, 0.05);
  const head = new THREE.Mesh(new THREE.BoxGeometry(0.20, 0.055, 0.23), navyShell);
  head.position.set(0.0, 0.48, 0.05);
  magGroup.add(rail, head);

  const rodGeo = new THREE.CylinderGeometry(0.0045, 0.0045, 0.11, 8);
  for (let r = 0; r < 4; r++) {
    for (let c = 0; c < 4; c++) {
      const rod = new THREE.Mesh(rodGeo, steelMat);
      rod.position.set(-0.06 + c * 0.04, 0.405, -0.02 + r * 0.048);
      magGroup.add(rod);
    }
  }

  registerInstrumentPart(root, magGroup, partsMeta.ext_magnetic_head, handles);

  // ── 6) UV-C Decontamination Bar & Touchscreen (+X, +Z) ───────────
  const uvGroup = new THREE.Group();
  uvGroup.name = 'ext_uv_screen';

  const uvBar = new THREE.Mesh(new THREE.CylinderGeometry(0.011, 0.011, 0.46, 12), uvGlow);
  uvBar.rotation.z = Math.PI / 2;
  uvBar.position.set(0, 0.565, -0.08);
  uvGroup.add(uvBar);

  const bezel = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.135, 0.032), navyShell);
  bezel.position.set(0.14, 0.095, 0.285);
  bezel.rotation.x = -0.35;
  const lcd = new THREE.Mesh(
    new THREE.PlaneGeometry(0.33, 0.11),
    new THREE.MeshBasicMaterial({ map: createExtractorScreenTexture() })
  );
  lcd.position.set(0.14, 0.10, 0.304);
  lcd.rotation.x = -0.35;
  uvGroup.add(bezel, lcd);

  registerInstrumentPart(root, uvGroup, partsMeta.ext_uv_screen, handles);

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
