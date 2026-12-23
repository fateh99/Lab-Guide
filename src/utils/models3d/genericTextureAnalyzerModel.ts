import * as THREE from 'three';
import type {
  Instrument3DAssembly,
  Instrument3DCameraPreset,
  Instrument3DPartHandle,
  Instrument3DPartMetadata,
} from '../../types/instrument3DModel';
import { countObjectTriangles, registerInstrumentPart } from '../instrument3DGlbLoader';

export const partsMeta: Record<string, Instrument3DPartMetadata> = {
  tx_base_column: {
    id: 'tx_base_column',
    nameAr: 'القاعدة الثقيلة والعمود الرأسي وبرغي الحركة',
    nameEn: 'Rigid Base Frame, Vertical Column & Lead Screw',
    roleAr:
      'يوفر إطاراً ميكانيكياً فائق الصلابة خالياً من الانحناء مع برغي حركة كروي رأسي دقيق لضمان دقة الإزاحة والصلابة أثناء اختبار القوام.',
    roleEn:
      'High-stiffness anodized base and single vertical column enclosing a precision ball/lead screw for zero-flex compression testing.',
    specsAr: 'إطار اختبار أحادي العمود • معيار ISO 11036 • دقة 0.001 mm',
    specsEn: 'Single-Column Frame • ISO 11036 TPA • 0.001 mm Drive',
    accentHex: '#1E293B',
    explodeOffset: [0, 0, 0],
  },
  tx_stage_sample: {
    id: 'tx_stage_sample',
    nameAr: 'منصة تثبيت العينة السفلية وعينة الجيلاتين',
    nameEn: 'T-Slot Sample Stage, Lower Platen & Gel Sample',
    roleAr:
      'منصة الألمنيوم المفرّزة بمجاري T-slot تثبّت الصفيحة السفلية وعينة الجيلاتين أو الغذاء بدقة محورية أسفل مسبار الضغط مباشرة.',
    roleEn:
      'Machined T-slot base plate centers the lower platen and colored gel/food specimen coaxially beneath the compression probe.',
    specsAr: 'قاعدة T-slot سريعة التثبيت • صفيحة دائرية • محاذاة محورية',
    specsEn: 'T-Slot Mounting Deck • Lower Platen • Gel Specimen',
    accentHex: '#F43F5E',
    explodeOffset: [0, 0.04, 0.50],
  },
  tx_crosshead_loadcell: {
    id: 'tx_crosshead_loadcell',
    nameAr: 'الذراع المتحرك ووحدة خلية الحمل الدقيقة',
    nameEn: 'Motorized Moving Crosshead & Load Cell',
    roleAr:
      'ينزلق الذراع الرأسي بسرعة مضبوطة بينما تقيس خلية الحمل التناظرية/الرقمية القوة اللحظية بالنيوتن (N) أثناء الانضغاط والشد.',
    roleEn:
      'Servo-driven crosshead translates vertically carrying a precision interchangeable load cell resolving force in Newtons (N).',
    specsAr: 'خلية حمل 5–500 N • سرعة 0.01–40 mm/s • حماية فرط حمل',
    specsEn: '5–500 N Load Cell • Variable Speed • Overload Stop',
    accentHex: '#0D9488',
    explodeOffset: [0, 0.34, 0.04],
  },
  tx_bloom_probe: {
    id: 'tx_bloom_probe',
    nameAr: 'المسبار الأسطواني / البلوم القابل للتبديل',
    nameEn: 'Interchangeable Cylindrical / Bloom Probe',
    roleAr:
      'مسبار قياسي من الفولاذ أو الأكريليك يخترق سطح الهلام أو الطعام لتحديد الصلابة (Bloom) والمرونة والتماسك والالتصاق.',
    roleEn:
      'Quick-thread stainless cylindrical/Bloom plunger penetrates the sample surface to quantify hardness, springiness, and chewiness.',
    specsAr: 'مسبار أسطواني قياسي • فك وتركيب سريع • فولاذ 316',
    specsEn: 'Standard Bloom Plunger • Quick-Thread • 316 Stainless',
    accentHex: '#38BDF8',
    explodeOffset: [0, 0.28, 0.44],
  },
  tx_screw_cover: {
    id: 'tx_screw_cover',
    nameAr: 'غطاء حماية برغي الحركة والمحرك الخطوي',
    nameEn: 'Column Lead-Screw Cover & Stepper Housing',
    roleAr:
      'يحمي البرغي الكروي والمحرك الخطوي العلوي من الغبار وبقايا العينات الغذائية ويضمن حركة هادئة ومستقرة طويلة الأمد.',
    roleEn:
      'Shields the precision lead screw and top stepper drive from food debris while damping mechanical resonance during rapid strokes.',
    specsAr: 'غلاف حماية مانع للغبار • محرك خطوي هادئ',
    specsEn: 'Dust-Sealed Shroud • Low-Noise Stepper Cap',
    accentHex: '#64748B',
    explodeOffset: [-0.44, 0.28, -0.04],
  },
  tx_control_display: {
    id: 'tx_control_display',
    nameAr: 'لوحة التحكم وشاشة منحنى القوة والمسافة',
    nameEn: 'Control Keypad & Force-Distance Display',
    roleAr:
      'تعرض منحنى الضغط الثنائي (TPA) وقيمة القوة القصوى (N) ومسافة الاختراق (mm) مع أزرار تشغيل/إيقاف سريعة في متناول المشغّل.',
    roleEn:
      'Plots the real-time Force vs Distance TPA curve alongside peak force (N), travel distance (mm), and tactile jog keys.',
    specsAr: 'قراءة القوة (N) والمسافة (mm) • منحنى TPA حي',
    specsEn: 'Live TPA Curve • Peak Force (N) • Jog Controls',
    accentHex: '#0284C7',
    explodeOffset: [0.42, 0.10, 0.42],
  },
};

export const cameraPreset: Instrument3DCameraPreset = {
  viewDirection: [1.95, 1.04, 2.95],
  fovDeg: 36,
  targetHeightFill: 0.66,
  usableHeightMarginFactor: 0.94,
  targetWidthFill: 0.86,
};

function createTpaScreenTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 300;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#07131e';
    ctx.fillRect(0, 0, 256, 300);
    ctx.strokeStyle = '#14b8a6';
    ctx.lineWidth = 4;
    ctx.strokeRect(5, 5, 246, 290);
    ctx.fillStyle = '#14b8a6';
    ctx.fillRect(12, 12, 232, 34);
    ctx.fillStyle = '#f8fafc';
    ctx.font = 'bold 16px ui-monospace, monospace';
    ctx.fillText('TEXTURE ANALYZER', 22, 35);

    ctx.fillStyle = '#fb7185';
    ctx.font = 'bold 42px ui-monospace, monospace';
    ctx.fillText('14.2 N', 22, 98);
    ctx.fillStyle = '#38bdf8';
    ctx.font = 'bold 28px ui-monospace, monospace';
    ctx.fillText('8.5 mm', 22, 140);

    // Classic double-bite TPA force curve
    ctx.beginPath();
    ctx.strokeStyle = '#2dd4bf';
    ctx.lineWidth = 4;
    ctx.moveTo(22, 236);
    ctx.lineTo(64, 236);
    ctx.lineTo(94, 168);
    ctx.lineTo(124, 236);
    ctx.lineTo(154, 236);
    ctx.lineTo(182, 186);
    ctx.lineTo(212, 236);
    ctx.lineTo(234, 236);
    ctx.stroke();

    ctx.fillStyle = '#cbd5e1';
    ctx.font = '600 15px ui-monospace, monospace';
    ctx.fillText('TPA PEAK • ISO 11036', 22, 276);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  return tex;
}

export function build(): Instrument3DAssembly {
  const root = new THREE.Group();
  root.name = 'generic_texture_analyzer_procedural';
  const handles: Instrument3DPartHandle[] = [];

  const bodyMat = new THREE.MeshStandardMaterial({ color: 0xe6edf4, roughness: 0.34, metalness: 0.24 });
  const navyMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.44, metalness: 0.32 });
  const slateMat = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.46, metalness: 0.38 });
  const steelMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.16, metalness: 0.92 });
  const tealMat = new THREE.MeshStandardMaterial({ color: 0x0d9488, roughness: 0.3, metalness: 0.24 });
  const rubberMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.92 });
  const gelMat = new THREE.MeshStandardMaterial({
    color: 0xf43f5e,
    transparent: true,
    opacity: 0.72,
    roughness: 0.14,
  });

  const footH = 0.04;

  // 1. RIGID BASE FRAME, VERTICAL COLUMN & LEAD SCREW (FIXED)
  const frame = new THREE.Group();
  [
    [-0.46, -0.34],
    [0.46, -0.34],
    [-0.46, 0.34],
    [0.46, 0.34],
  ].forEach(([fx, fz]) => {
    const f = new THREE.Mesh(new THREE.CylinderGeometry(0.052, 0.06, footH, 12), rubberMat);
    f.position.set(fx, footH / 2, fz);
    frame.add(f);
  });

  const baseSlab = new THREE.Mesh(new THREE.BoxGeometry(1.12, 0.14, 0.88), navyMat);
  baseSlab.position.set(0, footH + 0.07, 0);
  const topDeck = new THREE.Mesh(new THREE.BoxGeometry(1.10, 0.036, 0.86), bodyMat);
  topDeck.position.set(0, footH + 0.155, 0);

  // Sturdy single vertical column at rear center-left
  const colX = -0.10;
  const colZ = -0.26;
  const column = new THREE.Mesh(new THREE.BoxGeometry(0.26, 1.24, 0.22), bodyMat);
  column.position.set(colX, footH + 0.78, colZ);
  // Visible precision lead screw in front groove of column
  const leadScrew = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.024, 1.12, 12), steelMat);
  leadScrew.position.set(colX, footH + 0.78, colZ + 0.13);
  const colTrim = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.04, 0.24), tealMat);
  colTrim.position.set(colX, footH + 1.40, colZ);

  frame.add(baseSlab, topDeck, column, leadScrew, colTrim);
  registerInstrumentPart(root, frame, partsMeta.tx_base_column, handles);

  // 2. T-SLOT SAMPLE STAGE, LOWER PLATEN & COLORED GEL SAMPLE (+Z)
  const stageGroup = new THREE.Group();
  const stagePlate = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.045, 0.44), slateMat);
  stagePlate.position.set(colX, footH + 0.195, 0.14);
  // Decorative T-slot rails
  [-0.14, 0, 0.14].forEach((tx) => {
    const slot = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.012, 0.42), rubberMat);
    slot.position.set(colX + tx, footH + 0.22, 0.14);
    stageGroup.add(slot);
  });
  const lowerPlaten = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.19, 0.032, 22), steelMat);
  lowerPlaten.position.set(colX, footH + 0.238, 0.14);
  const gelSample = new THREE.Mesh(new THREE.CylinderGeometry(0.115, 0.12, 0.14, 20), gelMat);
  gelSample.position.set(colX, footH + 0.324, 0.14);
  stageGroup.add(stagePlate, lowerPlaten, gelSample);
  registerInstrumentPart(root, stageGroup, partsMeta.tx_stage_sample, handles);

  // 3. MOTORIZED MOVING CROSSHEAD & LOAD CELL (+Y)
  const crossGroup = new THREE.Group();
  const armBody = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.14, 0.48), navyMat);
  armBody.position.set(colX, footH + 0.90, -0.02);
  const armAccent = new THREE.Mesh(new THREE.BoxGeometry(0.25, 0.032, 0.49), tealMat);
  armAccent.position.set(colX, footH + 0.97, -0.02);
  // Brushed load cell block hanging under arm nose
  const loadCell = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.075, 0.12, 18), steelMat);
  loadCell.position.set(colX, footH + 0.77, 0.14);
  const loadRing = new THREE.Mesh(new THREE.TorusGeometry(0.078, 0.008, 6, 18), tealMat);
  loadRing.rotation.x = Math.PI / 2;
  loadRing.position.set(colX, footH + 0.73, 0.14);
  crossGroup.add(armBody, armAccent, loadCell, loadRing);
  registerInstrumentPart(root, crossGroup, partsMeta.tx_crosshead_loadcell, handles);

  // 4. INTERCHANGEABLE CYLINDRICAL / BLOOM PROBE (+Y, +Z separate from crosshead)
  const probeGroup = new THREE.Group();
  const probeShaft = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.18, 12), steelMat);
  probeShaft.position.set(colX, footH + 0.62, 0.14);
  const bloomTip = new THREE.Mesh(new THREE.CylinderGeometry(0.056, 0.056, 0.07, 18), steelMat);
  bloomTip.position.set(colX, footH + 0.50, 0.14);
  const tipRing = new THREE.Mesh(new THREE.TorusGeometry(0.058, 0.007, 6, 18), tealMat);
  tipRing.rotation.x = Math.PI / 2;
  tipRing.position.set(colX, footH + 0.53, 0.14);
  probeGroup.add(probeShaft, bloomTip, tipRing);
  registerInstrumentPart(root, probeGroup, partsMeta.tx_bloom_probe, handles);

  // 5. COLUMN LEAD-SCREW COVER & STEPPER HOUSING (-X, +Y)
  const covGroup = new THREE.Group();
  const shroud = new THREE.Mesh(new THREE.BoxGeometry(0.28, 1.06, 0.06), slateMat);
  shroud.position.set(colX, footH + 0.76, colZ - 0.14);
  const stepper = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.16, 0.22), navyMat);
  stepper.position.set(colX, footH + 1.48, colZ);
  covGroup.add(shroud, stepper);
  registerInstrumentPart(root, covGroup, partsMeta.tx_screw_cover, handles);

  // 6. SIDE CONTROL KEYPAD & FORCE-DISTANCE DISPLAY (+X, +Z)
  const ctrlPivot = new THREE.Group();
  ctrlPivot.position.set(0.36, footH + 0.52, -0.06);
  ctrlPivot.rotation.y = -0.18;
  const cBox = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.48, 0.14), navyMat);
  const cScr = new THREE.Mesh(
    new THREE.PlaneGeometry(0.26, 0.30),
    new THREE.MeshBasicMaterial({ map: createTpaScreenTexture() })
  );
  cScr.position.set(0, 0.06, 0.073);
  [-0.08, 0, 0.08].forEach((bx, i) => {
    const btn = new THREE.Mesh(
      new THREE.BoxGeometry(0.055, 0.045, 0.025),
      new THREE.MeshStandardMaterial({ color: i === 0 ? 0x0d9488 : i === 2 ? 0xef4444 : 0x475569, roughness: 0.35 })
    );
    btn.position.set(bx, -0.16, 0.078);
    ctrlPivot.add(btn);
  });
  ctrlPivot.add(cBox, cScr);
  registerInstrumentPart(root, ctrlPivot, partsMeta.tx_control_display, handles);

  root.updateMatrixWorld(true);
  const boundingBox = new THREE.Box3().setFromObject(root);
  const triangleCount = countObjectTriangles(root);

  return { root, parts: handles, source: 'procedural', triangleCount, boundingBox };
}
