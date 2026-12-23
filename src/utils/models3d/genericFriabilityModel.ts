import * as THREE from 'three';
import type {
  Instrument3DAssembly,
  Instrument3DCameraPreset,
  Instrument3DPartHandle,
  Instrument3DPartMetadata,
} from '../../types/instrument3DModel';
import { countObjectTriangles, registerInstrumentPart } from '../instrument3DGlbLoader';

export const partsMeta: Record<string, Instrument3DPartMetadata> = {
  fr_tilted_base: {
    id: 'fr_tilted_base',
    nameAr: 'الهيكل المائل ووحدة المحرك الكهربائي',
    nameEn: 'Tilted Base Housing & Motor Drive',
    roleAr:
      'قاعدة معدنية مائلة بزاوية اختبار دستورية 10° (وفق USP <1216>) تحوي محركاً متزامناً يدير الأسطوانتين بسرعة ثابتة 25 RPM.',
    roleEn:
      'Precision base tilted to the compendial 10° USP <1216> angle housing the geared synchronous motor driving dual drums at 25 RPM.',
    specsAr: 'زاوية ميل 10° • سرعة 25 ± 1 RPM • محور أفقي مزدوج',
    specsEn: '10° Tilt Angle • 25 ± 1 RPM Drive • Dual Shaft',
    accentHex: '#1E293B',
    explodeOffset: [0, 0, 0],
  },
  fr_twin_drums: {
    id: 'fr_twin_drums',
    nameAr: 'أسطوانتا الاختبار الشفافتان والمجرفة الهلالية',
    nameEn: 'Twin Transparent Friability Drums & Curved Scoop',
    roleAr:
      'أسطوانتان دائريتان من الأكريليك الشفاف تضم كل منهما مجرفة هلالية داخلية ترفع الأقراص وتُسقطها من ارتفاع 156 mm في كل دورة.',
    roleEn:
      'Clear acrylic dual drums each incorporating an internal curved baffle scoop lifting and tumbling tablets across a 156 mm drop per turn.',
    specsAr: 'قطر قياسي 283–287 mm • مجرفة هلالية • إختبار مزدوج',
    specsEn: 'Standard Acrylic Drums • Curved Scoop • Dual Station',
    accentHex: '#38BDF8',
    explodeOffset: [0, 0.24, 0.28],
  },
  fr_drum_caps: {
    id: 'fr_drum_caps',
    nameAr: 'أغطية التفريغ السريعة ومسامير التثبيت',
    nameEn: 'Quick-Lock Knurled Drum Caps',
    roleAr:
      'أغطية محورية مسننة تتيح تثبيت وفك الأسطوانات بسرعة لتفريغ الأقراص ووزنها قبل وبعد 100 دورة دون الحاجة لأدوات.',
    roleEn:
      'Tool-free knurled locking hubs securing both drums tightly against the drive spindle for rapid loading and discharge.',
    specsAr: 'فك وتركيب بدون أدوات • تفريغ سريع • إحكام محوري',
    specsEn: 'Tool-Free Knurled Caps • Fast Unload • Positive Lock',
    accentHex: '#0D9488',
    explodeOffset: [0, 0.28, 0.56],
  },
  fr_tablets_tray: {
    id: 'fr_tablets_tray',
    nameAr: 'الأقراص الدوائية وصينية الاستقبال السفلية',
    nameEn: 'Test Tablets & Discharge Tray',
    roleAr:
      'الأقراص الموزونة داخل الأسطوانات وصينية جمع سفلية مائلة تتلقى الأقراص تلقائياً عند التوقف وعكس اتجاه الدوران.',
    roleEn:
      'Sample tablets tumbling inside the drums plus an angled stainless lower tray catching discharged tablets upon reverse unload.',
    specsAr: 'عينة أقراص موزونة • تفريغ تلقائي • صينية قابلة للغسل',
    specsEn: 'Sample Tablets • Auto Discharge Tray • Stainless Steel',
    accentHex: '#CBD5E1',
    explodeOffset: [-0.36, 0.04, 0.34],
  },
  fr_counter_panel: {
    id: 'fr_counter_panel',
    nameAr: 'لوحة التحكم وشاشة العدّاد والزمن (25 RPM / 100 rev)',
    nameEn: 'Digital Counter Panel — 25 RPM / 100 rev',
    roleAr:
      'شاشة رقمية أمامية تعرض عدد الدورات المتبقي (100 rev) والسرعة (25 RPM) والزمن، وتتيح التبديل بين وضع العدّ أو المؤقت.',
    roleEn:
      'Front control display counting completed revolutions (100 rev) at fixed 25 RPM with selectable revolution or timed-run modes.',
    specsAr: '100 rev / 25 RPM • عدّاد دورات وزمن • USP <1216>',
    specsEn: '100 rev / 25 RPM • Rev/Timer Mode • USP <1216>',
    accentHex: '#06B6D4',
    explodeOffset: [0.32, 0.06, 0.36],
  },
};

export const cameraPreset: Instrument3DCameraPreset = {
  viewDirection: [1.72, 1.05, 2.95],
  fovDeg: 36,
  targetHeightFill: 0.66,
  usableHeightMarginFactor: 0.94,
  targetWidthFill: 0.86,
};

function createFriabilityScreenTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 176;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#07131e';
    ctx.fillRect(0, 0, 512, 176);
    ctx.strokeStyle = '#0d9488';
    ctx.lineWidth = 4;
    ctx.strokeRect(8, 8, 496, 160);
    ctx.fillStyle = '#06b6d4';
    ctx.fillRect(18, 18, 10, 140);

    ctx.fillStyle = '#94a3b8';
    ctx.font = 'bold 17px ui-monospace, monospace';
    ctx.fillText('FRIABILITY TESTER • USP <1216>', 42, 42);

    ctx.fillStyle = '#38bdf8';
    ctx.font = 'bold 50px ui-monospace, monospace';
    ctx.fillText('100', 42, 108);
    ctx.font = 'bold 22px ui-monospace, monospace';
    ctx.fillStyle = '#2dd4bf';
    ctx.fillText('REV', 152, 104);

    ctx.fillStyle = '#f8fafc';
    ctx.font = 'bold 44px ui-monospace, monospace';
    ctx.fillText('25', 268, 104);
    ctx.font = 'bold 22px ui-monospace, monospace';
    ctx.fillStyle = '#fbbf24';
    ctx.fillText('RPM', 340, 102);

    ctx.fillStyle = '#10b981';
    ctx.font = 'bold 17px ui-monospace, monospace';
    ctx.fillText('● TILT: 10°   •   TIME: 04:00', 42, 148);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  return tex;
}

export function build(): Instrument3DAssembly {
  const root = new THREE.Group();
  root.name = 'generic_friability_procedural';
  const handles: Instrument3DPartHandle[] = [];

  const bodyWhite = new THREE.MeshStandardMaterial({ color: 0xeef3f8, roughness: 0.34, metalness: 0.12 });
  const navyMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.42, metalness: 0.3 });
  const slateMat = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.46, metalness: 0.36 });
  const steelMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.18, metalness: 0.9 });
  const tealMat = new THREE.MeshStandardMaterial({ color: 0x0d9488, roughness: 0.28, metalness: 0.24 });
  const cyanMat = new THREE.MeshStandardMaterial({ color: 0x06b6d4, roughness: 0.28, metalness: 0.22 });
  const tabletMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.48, metalness: 0.02 });
  const rubberMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.9 });
  const drumGlass = new THREE.MeshStandardMaterial({
    color: 0xdbeafe,
    transparent: true,
    opacity: 0.34,
    roughness: 0.08,
    depthWrite: false,
    side: THREE.DoubleSide,
  });
  const drumRimMat = new THREE.MeshStandardMaterial({
    color: 0x93c5fd,
    transparent: true,
    opacity: 0.56,
    roughness: 0.18,
  });

  const footH = 0.036;
  const drumR = 0.27;
  const drumDepth = 0.10;
  const drumY = footH + 0.54;
  const drumZ = 0.06;

  // 1. TILTED BASE HOUSING & MOTOR DRIVE (FIXED)
  const baseGroup = new THREE.Group();
  [
    [-0.46, -0.26],
    [0.46, -0.26],
    [-0.46, 0.26],
    [0.46, 0.26],
  ].forEach(([fx, fz]) => {
    const f = new THREE.Mesh(new THREE.CylinderGeometry(0.044, 0.052, footH, 12), rubberMat);
    f.position.set(fx, footH / 2, fz);
    baseGroup.add(f);
  });

  // Subtle 10-deg tilted wedge chassis body
  const plinth = new THREE.Mesh(new THREE.BoxGeometry(1.12, 0.14, 0.66), navyMat);
  plinth.position.set(0, footH + 0.07, 0);
  const topHousing = new THREE.Mesh(new THREE.BoxGeometry(1.08, 0.20, 0.62), bodyWhite);
  topHousing.position.set(0, footH + 0.22, -0.02);
  topHousing.rotation.x = -0.14;
  const tealTrim = new THREE.Mesh(new THREE.BoxGeometry(1.10, 0.024, 0.64), tealMat);
  tealTrim.position.set(0, footH + 0.145, 0);

  // Drive tower + horizontal twin axle spindles
  const tower = new THREE.Mesh(new THREE.BoxGeometry(0.92, 0.42, 0.18), bodyWhite);
  tower.position.set(0, footH + 0.44, -0.12);
  [-0.31, 0.31].forEach((dx) => {
    const axle = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.028, 0.18, 14), steelMat);
    axle.rotation.x = Math.PI / 2;
    axle.position.set(dx, drumY, drumZ - 0.12);
    baseGroup.add(axle);
  });

  baseGroup.add(plinth, topHousing, tealTrim, tower);
  registerInstrumentPart(root, baseGroup, partsMeta.fr_tilted_base, handles);

  // 2. TWIN TRANSPARENT FRIABILITY DRUMS & CURVED SCOOP (+Y, +Z)
  const drumsGroup = new THREE.Group();
  [-0.31, 0.31].forEach((dx, idx) => {
    const drum = new THREE.Group();
    drum.position.set(dx, drumY, drumZ);

    const cylWall = new THREE.Mesh(new THREE.CylinderGeometry(drumR, drumR, drumDepth, 28, 1, true), drumGlass);
    cylWall.rotation.x = Math.PI / 2;
    const faceFront = new THREE.Mesh(new THREE.CircleGeometry(drumR, 28), drumGlass);
    faceFront.position.z = drumDepth / 2;
    const faceBack = new THREE.Mesh(new THREE.CircleGeometry(drumR, 28), drumGlass);
    faceBack.position.z = -drumDepth / 2;
    const rimF = new THREE.Mesh(new THREE.TorusGeometry(drumR, 0.011, 8, 28), drumRimMat);
    rimF.position.z = drumDepth / 2;
    const rimB = rimF.clone();
    rimB.position.z = -drumDepth / 2;

    // Signature curved internal lifting scoop baffle
    const scoopCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 0, 0),
      new THREE.Vector3(idx === 0 ? 0.08 : -0.08, -0.09, 0),
      new THREE.Vector3(idx === 0 ? 0.19 : -0.19, -0.17, 0),
    ]);
    const scoop = new THREE.Mesh(
      new THREE.TubeGeometry(scoopCurve, 12, 0.022, 6, false),
      tealMat
    );
    scoop.scale.set(1, 1, 1.9);

    drum.add(cylWall, faceFront, faceBack, rimF, rimB, scoop);
    drumsGroup.add(drum);
  });
  registerInstrumentPart(root, drumsGroup, partsMeta.fr_twin_drums, handles);

  // 3. QUICK-LOCK KNURLED DRUM CAPS (+Y, +Z further)
  const capsGroup = new THREE.Group();
  [-0.31, 0.31].forEach((dx) => {
    const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.056, 0.062, 0.044, 16), slateMat);
    cap.rotation.x = Math.PI / 2;
    cap.position.set(dx, drumY, drumZ + drumDepth / 2 + 0.022);
    const nut = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.032, 0.036, 12), cyanMat);
    nut.rotation.x = Math.PI / 2;
    nut.position.set(dx, drumY, drumZ + drumDepth / 2 + 0.05);
    capsGroup.add(cap, nut);
  });
  registerInstrumentPart(root, capsGroup, partsMeta.fr_drum_caps, handles);

  // 4. TEST TABLETS & DISCHARGE TRAY (-X, +Z)
  const tabGroup = new THREE.Group();
  [-0.31, 0.31].forEach((dx) => {
    for (let i = 0; i < 4; i++) {
      const t = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.028, 0.018, 12), tabletMat);
      t.rotation.x = Math.PI / 2;
      t.position.set(dx - 0.06 + i * 0.04, drumY - 0.21 + (i % 2) * 0.025, drumZ);
      tabGroup.add(t);
    }
    const tray = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.022, 0.16), steelMat);
    tray.position.set(dx, footH + 0.24, drumZ + 0.08);
    tray.rotation.x = 0.14;
    tabGroup.add(tray);
  });
  registerInstrumentPart(root, tabGroup, partsMeta.fr_tablets_tray, handles);

  // 5. DIGITAL COUNTER PANEL — 25 RPM / 100 REV (+X, +Z)
  const uiGroup = new THREE.Group();
  const scrPivot = new THREE.Group();
  scrPivot.position.set(0, footH + 0.125, 0.33);
  scrPivot.rotation.x = -0.34;
  const bezel = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.20, 0.042), navyMat);
  const lcd = new THREE.Mesh(
    new THREE.PlaneGeometry(0.60, 0.165),
    new THREE.MeshBasicMaterial({ map: createFriabilityScreenTexture() })
  );
  lcd.position.set(0, 0, 0.023);
  scrPivot.add(bezel, lcd);
  uiGroup.add(scrPivot);
  registerInstrumentPart(root, uiGroup, partsMeta.fr_counter_panel, handles);

  root.updateMatrixWorld(true);
  const boundingBox = new THREE.Box3().setFromObject(root);
  const triangleCount = countObjectTriangles(root);

  return { root, parts: handles, source: 'procedural', triangleCount, boundingBox };
}
