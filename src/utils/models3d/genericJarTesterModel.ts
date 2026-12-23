import * as THREE from 'three';
import type {
  Instrument3DAssembly,
  Instrument3DCameraPreset,
  Instrument3DPartHandle,
  Instrument3DPartMetadata,
} from '../../types/instrument3DModel';
import { countObjectTriangles, registerInstrumentPart } from '../instrument3DGlbLoader';

export const partsMeta: Record<string, Instrument3DPartMetadata> = {
  jt_base_gantry: {
    id: 'jt_base_gantry',
    nameAr: 'القاعدة السفلية المضيئة وإطار الحامل الخلفي',
    nameEn: 'Illuminated Base & Rear Gantry Frame',
    roleAr:
      'يوفر قاعدة فولاذية عريضة تحمل ستة كؤوس بالتساوي مع إطار خلفي متين يثبّت جسر المحرك العلوي ويمنع الاهتزازات أثناء الخلط السريع.',
    roleEn:
      'Sturdy benchtop deck supporting all six test jars beneath a rigid rear gantry supporting the synchronized overhead drive rail.',
    specsAr: 'معيار ASTM D2035 • 6 محطات أفقية • هيكل مقاوم للتآكل',
    specsEn: 'ASTM D2035 • 6-Paddle Flocculator • Rigid Gantry Frame',
    accentHex: '#1E293B',
    explodeOffset: [0, 0, 0],
  },
  jt_beakers_samples: {
    id: 'jt_beakers_samples',
    nameAr: 'الكؤوس الستة وعينات المياه قيد التخثير',
    nameEn: '6 Jar Test Beakers & Water Samples',
    roleAr:
      'تُملأ ستة كؤوس سعة 1000 mL بعينات المياه الخام وتُضاف إليها جرعات متدرجة من المروّب لمقارنة حجم الندف وسرعة الترسيب جنباً إلى جنب.',
    roleEn:
      'Six 1000 mL clear vessels receive raw water with stepped coagulant doses to visually compare floc formation and settling clarity.',
    specsAr: '6 كؤوس 1 L • مقارنة جرعات المروّب • زجاج بوروسيليكات',
    specsEn: '6 × 1 L Beakers • Side-by-Side Dosing • Clear Glass',
    accentHex: '#38BDF8',
    explodeOffset: [0, 0.06, 0.48],
  },
  jt_paddles_shafts: {
    id: 'jt_paddles_shafts',
    nameAr: 'مجاذيف وأعمدة التقليب الستة (فولاذ مقاوم للصدأ)',
    nameEn: '6 Stainless Stirring Paddles & Shafts',
    roleAr:
      'توفّر سرعة دوران متطابقة عبر جميع الكؤوس الستة لتحقيق خلط سريع (120–300 rpm) يتبعه ترويب لطيف (20–40 rpm) لنمو الندف دون تفتتها.',
    roleEn:
      'Identical flat-blade stainless impellers rotate in lockstep for flash mixing followed by gentle flocculation preventing shear breakup.',
    specsAr: 'فولاذ 316 • 6 مجاذيف قياسية • رفع وإغلاق سريع',
    specsEn: '316 Stainless • 6 Flat-Blade Paddles • Height Adjustable',
    accentHex: '#64748B',
    explodeOffset: [0, 0.30, 0.38],
  },
  jt_motor_rail: {
    id: 'jt_motor_rail',
    nameAr: 'جسر المحرك العلوي وآلية نقل الحركة',
    nameEn: 'Overhead Motor Rail & Synchronized Belt Drive',
    roleAr:
      'ينقل عزم الدوران من محرك واحد هادئ عبر سير مسنن إلى الأعمدة الستة لضمان تطابق السرعة الزاوية وتجانس ظروف الاختبار في جميع الكؤوس.',
    roleEn:
      'Single variable-speed drive motor coupled via a toothed timing belt guarantees perfectly synchronized RPM across all six shafts.',
    specsAr: 'سير مسنن متزامن • محرك 10–300 rpm • تشغيل صامت',
    specsEn: 'Toothed Belt Drive • 10–300 rpm Sync • Quiet DC Motor',
    accentHex: '#0D9488',
    explodeOffset: [0, 0.46, 0.0],
  },
  jt_backlight_panel: {
    id: 'jt_backlight_panel',
    nameAr: 'لوحة الإضاءة الخلفية لتباين الندف',
    nameEn: 'Removable Backlight Diffuser Panel',
    roleAr:
      'تُصدر إضاءة LED بيضاء باردة ومتجانسة من الخلف وأسفل الكؤوس لإبراز الندف الدقيقة ومراقبة سرعة ترسبها دون إبهار بصري.',
    roleEn:
      'Glare-free cool-white LED diffuser illuminates suspended flocs from behind and beneath to sharply reveal settling velocity.',
    specsAr: 'إضاءة LED باردة متجانسة • بدون وهج • قابلة للفك والتنظيف',
    specsEn: 'Glare-Free LED Diffuser • Floc Contrast • Easy Clean',
    accentHex: '#E0F2FE',
    explodeOffset: [-0.32, 0.24, -0.22],
  },
  jt_control_console: {
    id: 'jt_control_console',
    nameAr: 'وحدة التحكم الرقمية للسرعة والمؤقتات',
    nameEn: 'Digital RPM/Timer Control Console',
    roleAr:
      'تتيح برمجة سرعات الخلط السريع والترويب البطيء وأزمنة الانتظار وعرض القيم الحالية على شاشة رقمية واضحة.',
    roleEn:
      'Programs sequential flash-mix and slow-flocculation speeds with independent timers and clear digital RPM countdown display.',
    specsAr: 'برامج متعددة المراحل • مؤقت رقمي • قراءة RPM لحظية',
    specsEn: 'Multi-Step Profiles • Digital Timer • Live RPM Readout',
    accentHex: '#0284C7',
    explodeOffset: [0.36, 0.28, 0.14],
  },
};

export const cameraPreset: Instrument3DCameraPreset = {
  viewDirection: [1.55, 0.96, 3.12],
  fovDeg: 36,
  targetHeightFill: 0.66,
  usableHeightMarginFactor: 0.94,
  targetWidthFill: 0.88,
};

function createJarScreenTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 220;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#07131e';
    ctx.fillRect(0, 0, 256, 220);
    ctx.strokeStyle = '#14b8a6';
    ctx.lineWidth = 4;
    ctx.strokeRect(5, 5, 246, 210);
    ctx.fillStyle = '#14b8a6';
    ctx.fillRect(12, 12, 232, 34);
    ctx.fillStyle = '#f8fafc';
    ctx.font = 'bold 17px ui-monospace, monospace';
    ctx.fillText('JAR TESTER • D2035', 22, 35);

    ctx.fillStyle = '#38bdf8';
    ctx.font = 'bold 46px ui-monospace, monospace';
    ctx.fillText('120 RPM', 20, 108);

    ctx.fillStyle = '#fbbf24';
    ctx.font = 'bold 30px ui-monospace, monospace';
    ctx.fillText('15:00 min', 20, 158);

    ctx.fillStyle = '#cbd5e1';
    ctx.font = '600 15px ui-monospace, monospace';
    ctx.fillText('FLOC STAGE 2 • 6-PADDLE', 20, 196);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  return tex;
}

export function build(): Instrument3DAssembly {
  const root = new THREE.Group();
  root.name = 'generic_jar_tester_procedural';
  const handles: Instrument3DPartHandle[] = [];

  const bodyMat = new THREE.MeshStandardMaterial({ color: 0xe6edf4, roughness: 0.36, metalness: 0.14 });
  const navyMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.44, metalness: 0.3 });
  const slateMat = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.46, metalness: 0.36 });
  const steelMat = new THREE.MeshStandardMaterial({ color: 0xd4dde8, roughness: 0.18, metalness: 0.9 });
  const tealMat = new THREE.MeshStandardMaterial({ color: 0x0d9488, roughness: 0.3, metalness: 0.24 });
  const rubberMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.92 });
  const lightDeckMat = new THREE.MeshStandardMaterial({
    color: 0xe0f2fe,
    emissive: 0xbae6fd,
    emissiveIntensity: 0.32,
    roughness: 0.25,
  });
  const glassMat = new THREE.MeshStandardMaterial({
    color: 0xdbeafe,
    transparent: true,
    opacity: 0.34,
    roughness: 0.08,
    depthWrite: false,
    side: THREE.DoubleSide,
  });

  const colXs = [-0.66, -0.44, -0.22, 0.0, 0.22, 0.44];
  const footH = 0.04;

  // 1. ILLUMINATED BASE & REAR GANTRY FRAME (FIXED)
  const frame = new THREE.Group();
  [
    [-0.74, -0.24],
    [0.74, -0.24],
    [-0.74, 0.24],
    [0.74, 0.24],
  ].forEach(([fx, fz]) => {
    const f = new THREE.Mesh(new THREE.CylinderGeometry(0.048, 0.056, footH, 12), rubberMat);
    f.position.set(fx, footH / 2, fz);
    frame.add(f);
  });

  const baseBox = new THREE.Mesh(new THREE.BoxGeometry(1.68, 0.12, 0.62), navyMat);
  baseBox.position.set(0, footH + 0.06, 0);
  // Subtle cool-white backlit strip on base top beneath the 6 jars (no Bloom)
  const deckGlow = new THREE.Mesh(new THREE.BoxGeometry(1.32, 0.018, 0.28), lightDeckMat);
  deckGlow.position.set(-0.11, footH + 0.126, 0.08);
  const frontTrim = new THREE.Mesh(new THREE.BoxGeometry(1.70, 0.028, 0.64), tealMat);
  frontTrim.position.set(0, footH + 0.12, 0);

  // Slim side rear gantry uprights
  const postGeo = new THREE.BoxGeometry(0.065, 0.82, 0.12);
  const postL = new THREE.Mesh(postGeo, slateMat);
  postL.position.set(-0.78, footH + 0.52, -0.18);
  const postR = new THREE.Mesh(postGeo, slateMat);
  postR.position.set(0.56, footH + 0.52, -0.18);

  frame.add(baseBox, deckGlow, frontTrim, postL, postR);
  registerInstrumentPart(root, frame, partsMeta.jt_base_gantry, handles);

  // 2. 6 JAR TEST BEAKERS & GRADED WATER SAMPLES (+Z)
  const beakersGroup = new THREE.Group();
  const jarColors = [0x93c5fd, 0x7dd3fc, 0x38bdf8, 0x2dd4bf, 0x5eead4, 0xbae6fd];
  const cupGeo = new THREE.BoxGeometry(0.165, 0.30, 0.165);
  const liqGeo = new THREE.BoxGeometry(0.15, 0.20, 0.15);
  colXs.forEach((cx, i) => {
    const jar = new THREE.Mesh(cupGeo, glassMat);
    jar.position.set(cx, footH + 0.285, 0.08);
    const liq = new THREE.Mesh(
      liqGeo,
      new THREE.MeshStandardMaterial({
        color: jarColors[i],
        transparent: true,
        opacity: 0.44,
        roughness: 0.12,
        depthWrite: false,
      })
    );
    liq.position.set(cx, footH + 0.24, 0.08);
    beakersGroup.add(jar, liq);
  });
  registerInstrumentPart(root, beakersGroup, partsMeta.jt_beakers_samples, handles);

  // 3. 6 STAINLESS STIRRING PADDLES & SHAFTS (+Y, +Z)
  const padGroup = new THREE.Group();
  const shaftGeo = new THREE.CylinderGeometry(0.01, 0.01, 0.62, 8);
  const bladeGeo = new THREE.BoxGeometry(0.105, 0.048, 0.01);
  const hubGeo = new THREE.CylinderGeometry(0.022, 0.022, 0.04, 10);
  colXs.forEach((cx) => {
    const shaft = new THREE.Mesh(shaftGeo, steelMat);
    shaft.position.set(cx, footH + 0.56, 0.08);
    const blade = new THREE.Mesh(bladeGeo, steelMat);
    blade.position.set(cx, footH + 0.26, 0.08);
    const hub = new THREE.Mesh(hubGeo, tealMat);
    hub.position.set(cx, footH + 0.85, 0.08);
    padGroup.add(shaft, blade, hub);
  });
  registerInstrumentPart(root, padGroup, partsMeta.jt_paddles_shafts, handles);

  // 4. OVERHEAD MOTOR RAIL & SYNCHRONIZED BELT DRIVE (+Y)
  const railGroup = new THREE.Group();
  const railBar = new THREE.Mesh(new THREE.BoxGeometry(1.42, 0.12, 0.24), bodyMat);
  railBar.position.set(-0.11, footH + 0.94, 0.04);
  const railTrim = new THREE.Mesh(new THREE.BoxGeometry(1.44, 0.032, 0.26), navyMat);
  railTrim.position.set(-0.11, footH + 1.00, 0.04);
  // Subtle visible drive belt running across pulleys
  const belt = new THREE.Mesh(new THREE.BoxGeometry(1.22, 0.018, 0.06), rubberMat);
  belt.position.set(-0.11, footH + 0.89, 0.08);
  const motorCan = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.065, 0.14, 16), slateMat);
  motorCan.position.set(-0.68, footH + 1.07, 0.02);
  railGroup.add(railBar, railTrim, belt, motorCan);
  registerInstrumentPart(root, railGroup, partsMeta.jt_motor_rail, handles);

  // 5. REMOVABLE BACKLIGHT DIFFUSER PANEL (-X, +Y, -Z)
  const backGroup = new THREE.Group();
  const diffPanel = new THREE.Mesh(new THREE.BoxGeometry(1.28, 0.34, 0.032), lightDeckMat);
  diffPanel.position.set(-0.11, footH + 0.34, -0.11);
  const diffFrameTop = new THREE.Mesh(new THREE.BoxGeometry(1.30, 0.028, 0.04), navyMat);
  diffFrameTop.position.set(-0.11, footH + 0.51, -0.11);
  backGroup.add(diffPanel, diffFrameTop);
  registerInstrumentPart(root, backGroup, partsMeta.jt_backlight_panel, handles);

  // 6. DIGITAL RPM / TIMER CONTROL CONSOLE (+X, +Y)
  const ctrlGroup = new THREE.Group();
  const cBox = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.42, 0.26), navyMat);
  cBox.position.set(0.68, footH + 0.42, 0.02);
  const cScr = new THREE.Mesh(
    new THREE.PlaneGeometry(0.23, 0.20),
    new THREE.MeshBasicMaterial({ map: createJarScreenTexture() })
  );
  cScr.position.set(0.68, footH + 0.46, 0.153);
  const cKnob = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.035, 0.03, 14), tealMat);
  cKnob.rotation.x = Math.PI / 2;
  cKnob.position.set(0.68, footH + 0.29, 0.16);
  ctrlGroup.add(cBox, cScr, cKnob);
  registerInstrumentPart(root, ctrlGroup, partsMeta.jt_control_console, handles);

  root.updateMatrixWorld(true);
  const boundingBox = new THREE.Box3().setFromObject(root);
  const triangleCount = countObjectTriangles(root);

  return { root, parts: handles, source: 'procedural', triangleCount, boundingBox };
}
