import * as THREE from 'three';
import type {
  Instrument3DAssembly,
  Instrument3DCameraPreset,
  Instrument3DPartHandle,
  Instrument3DPartMetadata,
} from '../../types/instrument3DModel';
import { countObjectTriangles, registerInstrumentPart } from '../instrument3DGlbLoader';

export const partsMeta: Record<string, Instrument3DPartMetadata> = {
  visc_stand_base: {
    id: 'visc_stand_base',
    nameAr: 'القاعدة ذات الأرجل وفقاعة التسوية والعمود الرأسي',
    nameEn: 'Leveling Stand Base & Rack-and-Pinion Column',
    roleAr:
      'قاعدة ثقيلة على شكل حرف U/T مزودة بأرجل تسوية وفقاعة ميزان أفقية لضمان عمودية المغزل، مع عمود رأسي بمسنّن رفع لخفض الرأس بدقة.',
    roleEn:
      'Heavy U-shaped leveling base with adjustable feet, bubble spirit level, and rack-and-pinion column for precise vertical positioning.',
    specsAr: 'قاعدة ثقيلة U/T • فقاعة تسوية أفقية • مسنّن رفع رأسي',
    specsEn: 'Heavy U-Base • Bubble Level • Rack-and-Pinion Column',
    accentHex: '#1E293B',
    explodeOffset: [0, 0, 0],
  },
  visc_sensing_head: {
    id: 'visc_sensing_head',
    nameAr: 'رأس القياس والزنبرك الحساس والمحرّك',
    nameEn: 'Motorized Sensing Head & Torque Transducer',
    roleAr:
      'الوحدة العلوية الدوارة التي تضم المحرك المتدرج والزنبرك المعاير (Be-Cu) ومحول العزم لقياس مقاومة السائل للدوران بدقة عالية.',
    roleEn:
      'Upper measurement head housing the stepper drive motor, calibrated torsion spring, and optical torque transducer.',
    specsAr: 'قياس عزم 0–100% • 0.1–250 RPM • معايرة زنبرك دقيقة',
    specsEn: 'Calibrated Spring • 0.1–250 RPM • Optical Torque Sensor',
    accentHex: '#0D9488',
    explodeOffset: [0, 0.16, 0],
  },
  visc_touchscreen: {
    id: 'visc_touchscreen',
    nameAr: 'الشاشة الرقمية ولوحة التحكم الأمامية',
    nameEn: 'Tilted Touchscreen — cP / %Torque / RPM',
    roleAr:
      'شاشة لمس مائلة تعرض اللزوجة الديناميكية مباشرةً بوحدتي cP وmPa·s مع نسبة العزم (%Torque) وسرعة الدوران وحرارة العينة.',
    roleEn:
      'Angled digital touchscreen presenting live viscosity in cP / mPa·s alongside %Torque, spindle RPM, and sample temperature.',
    specsAr: 'cP / mPa·s • %Torque / RPM • واجهة لمس مائلة',
    specsEn: 'cP / mPa·s Readout • %Torque • Spindle RPM',
    accentHex: '#0284C7',
    explodeOffset: [0, 0.08, 0.24],
  },
  visc_guard_spindle: {
    id: 'visc_guard_spindle',
    nameAr: 'ساق الحماية والمغازل الأسطوانية/القرصية القابلة للتبديل',
    nameEn: 'Guard Leg & Interchangeable Spindles',
    roleAr:
      'قوس حماية معدني يحمي محور الدوران، ومغزل قياس فولاذي (LV/RV) قابل للتبديل السريع لتغطية نطاقات لزوجة متعددة.',
    roleEn:
      'Removable stainless guard leg protecting the drive shaft, paired with quick-connect cylindrical and disc spindles for wide viscosity ranges.',
    specsAr: 'فولاذ مقاوم للصدأ • طقم مغازل LV/RV • ساق حماية قابلة للفك',
    specsEn: '316L Guard Leg • Quick-Connect LV/RV Spindles',
    accentHex: '#64748B',
    explodeOffset: [-0.22, 0.0, 0.16],
  },
  visc_sample_beaker: {
    id: 'visc_sample_beaker',
    nameAr: 'كأس العينة ومحلول السائل اللزج',
    nameEn: 'Glass Sample Beaker & Test Fluid',
    roleAr:
      'كأس بوروسيليكات قياسي سعة 600 mL مملوء بعينة سائل لزج متجانس حتى علامة الغمر المرجعية لضمان دقة معامل القص.',
    roleEn:
      'Standard 600 mL borosilicate glass beaker holding homogeneous amber/teal test fluid filled to the spindle immersion groove.',
    specsAr: 'زجاج بوروسيليكات 600 mL • مستوى غمر قياسي • سائل اختباري',
    specsEn: '600 mL Borosilicate • Immersion Mark • Test Fluid',
    accentHex: '#F59E0B',
    explodeOffset: [0, 0.0, 0.22],
  },
  visc_rtd_probe: {
    id: 'visc_rtd_probe',
    nameAr: 'مسبار الحرارة الجانبي RTD وحامله',
    nameEn: 'Side RTD Temperature Probe & Bracket',
    roleAr:
      'مسبار حرارة Pt100/RTD مغمور بجانب الكأس لتصحيح قراءات اللزوجة حرارياً وتوثيق درجة حرارة الاختبار بدقة ±0.1 °C.',
    roleEn:
      'Side-mounted RTD/Pt100 immersion probe held by an articulated bracket to track sample temperature within ±0.1 °C during shear runs.',
    specsAr: 'مسبار RTD/Pt100 • دقة ±0.1 °C • حامل مفصلي',
    specsEn: 'RTD/Pt100 Probe • ±0.1 °C • Side Mounting Bracket',
    accentHex: '#06B6D4',
    explodeOffset: [0.22, 0.04, 0.16],
  },
};

export const cameraPreset: Instrument3DCameraPreset = {
  viewDirection: [1.85, 0.85, 3.1],
  fovDeg: 36,
  targetHeightFill: 0.68,
  usableHeightMarginFactor: 0.94,
  targetWidthFill: 0.84,
};

function createViscometerScreenTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#07131e';
    ctx.fillRect(0, 0, 512, 256);

    ctx.strokeStyle = '#0d9488';
    ctx.lineWidth = 5;
    ctx.strokeRect(8, 8, 496, 240);

    ctx.fillStyle = '#0d9488';
    ctx.fillRect(18, 18, 476, 36);
    ctx.fillStyle = '#f8fafc';
    ctx.font = 'bold 18px ui-monospace, monospace';
    ctx.fillText('ROTATIONAL VISCOMETER  •  RHEO', 30, 42);

    ctx.fillStyle = '#38bdf8';
    ctx.font = 'bold 58px ui-monospace, monospace';
    ctx.fillText('1248.5', 30, 118);
    ctx.fillStyle = '#94a3b8';
    ctx.font = 'bold 24px ui-monospace, monospace';
    ctx.fillText('cP / mPa·s', 300, 114);

    // Torque bar
    ctx.fillStyle = '#1e293b';
    ctx.fillRect(30, 140, 452, 28);
    ctx.fillStyle = '#10b981';
    ctx.fillRect(32, 142, 286, 24);
    ctx.fillStyle = '#f8fafc';
    ctx.font = 'bold 16px ui-monospace, monospace';
    ctx.fillText('TORQUE: 63.8%', 42, 160);

    ctx.fillStyle = '#fbbf24';
    ctx.font = 'bold 26px ui-monospace, monospace';
    ctx.fillText('RPM: 60.0', 30, 212);
    ctx.fillStyle = '#2dd4bf';
    ctx.fillText('SP: LV-2', 216, 212);
    ctx.fillStyle = '#f8fafc';
    ctx.fillText('25.0°C', 382, 212);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  return tex;
}

function createBubbleLevelTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 128;
  canvas.height = 128;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#0f172a';
    ctx.beginPath();
    ctx.arc(64, 64, 60, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#84cc16';
    ctx.beginPath();
    ctx.arc(64, 64, 50, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = '#1e293b';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(64, 64, 22, 0, Math.PI * 2);
    ctx.stroke();

    // Air bubble
    ctx.fillStyle = '#ecfccb';
    ctx.beginPath();
    ctx.arc(62, 62, 13, 0, Math.PI * 2);
    ctx.fill();
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

export function build(): Instrument3DAssembly {
  const root = new THREE.Group();
  root.name = 'generic_viscometer_procedural';
  const handles: Instrument3DPartHandle[] = [];

  const bodyWhite = new THREE.MeshStandardMaterial({ color: 0xe6edf4, roughness: 0.30, metalness: 0.24 });
  const navyMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.42, metalness: 0.34 });
  const slateMat = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.48, metalness: 0.40 });
  const steelMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.18, metalness: 0.90 });
  const tealMat = new THREE.MeshStandardMaterial({ color: 0x0d9488, roughness: 0.28, metalness: 0.22 });
  const cyanMat = new THREE.MeshStandardMaterial({ color: 0x06b6d4, roughness: 0.28, metalness: 0.20 });
  const rubberMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.90 });
  const glassMat = new THREE.MeshStandardMaterial({
    color: 0xdbeafe,
    transparent: true,
    opacity: 0.34,
    roughness: 0.08,
    depthWrite: false,
    side: THREE.DoubleSide,
  });
  const amberFluidMat = new THREE.MeshStandardMaterial({
    color: 0xf59e0b,
    transparent: true,
    opacity: 0.56,
    roughness: 0.14,
    depthWrite: false,
  });

  const footH = 0.042;
  const baseH = 0.056;
  const baseTopY = footH + baseH; // 0.098

  // 1. LEVELING STAND BASE & RACK-AND-PINION COLUMN (FIXED)
  const standGroup = new THREE.Group();
  [
    [-0.22, 0.19],
    [0.22, 0.19],
    [0, -0.22],
  ].forEach(([fx, fz]) => {
    const foot = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.046, footH, 14), rubberMat);
    foot.position.set(fx, footH / 2, fz);
    const thumb = new THREE.Mesh(new THREE.CylinderGeometry(0.042, 0.042, 0.016, 14), slateMat);
    thumb.position.set(fx, footH + 0.01, fz);
    standGroup.add(foot, thumb);
  });

  // Heavy U-shaped base casting
  const rearBar = new THREE.Mesh(new THREE.BoxGeometry(0.50, baseH, 0.17), navyMat);
  rearBar.position.set(0, footH + baseH / 2, -0.17);
  const armL = new THREE.Mesh(new THREE.BoxGeometry(0.11, baseH, 0.36), navyMat);
  armL.position.set(-0.195, footH + baseH / 2, 0.06);
  const armR = armL.clone();
  armR.position.x = 0.195;
  // Center beaker pad between arms
  const stagePlate = new THREE.Mesh(new THREE.CylinderGeometry(0.135, 0.142, 0.016, 24), steelMat);
  stagePlate.position.set(0, footH + 0.022, 0.10);
  const stageSupport = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.022, 0.24), slateMat);
  stageSupport.position.set(0, footH + 0.012, 0.04);

  // Bubble spirit level mounted on front-right base arm
  const levelRing = new THREE.Mesh(new THREE.CylinderGeometry(0.030, 0.032, 0.016, 18), steelMat);
  levelRing.position.set(0.195, baseTopY + 0.008, 0.18);
  const levelFace = new THREE.Mesh(
    new THREE.CircleGeometry(0.026, 18),
    new THREE.MeshBasicMaterial({ map: createBubbleLevelTexture() })
  );
  levelFace.rotation.x = -Math.PI / 2;
  levelFace.position.set(0.195, baseTopY + 0.017, 0.18);

  // Vertical chrome rack-and-pinion column
  const colH = 0.90;
  const colBase = new THREE.Mesh(new THREE.CylinderGeometry(0.046, 0.056, 0.06, 16), slateMat);
  colBase.position.set(0, baseTopY + 0.03, -0.17);
  const column = new THREE.Mesh(new THREE.CylinderGeometry(0.026, 0.026, colH, 18), steelMat);
  column.position.set(0, baseTopY + colH / 2, -0.17);
  // Gear rack strip on column front
  const rack = new THREE.Mesh(new THREE.BoxGeometry(0.016, colH - 0.12, 0.014), navyMat);
  rack.position.set(0, baseTopY + colH / 2 - 0.01, -0.145);
  const colCap = new THREE.Mesh(new THREE.CylinderGeometry(0.030, 0.030, 0.024, 16), tealMat);
  colCap.position.set(0, baseTopY + colH + 0.01, -0.17);

  // Elevating clamp carriage & dual handwheel knobs
  const carriageY = 0.72;
  const carriage = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.14, 0.12), navyMat);
  carriage.position.set(0, carriageY, -0.14);
  const knobShaft = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.24, 10), steelMat);
  knobShaft.rotation.z = Math.PI / 2;
  knobShaft.position.set(0, carriageY, -0.15);
  const knobL = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.036, 0.028, 16), tealMat);
  knobL.rotation.z = Math.PI / 2;
  knobL.position.set(-0.125, carriageY, -0.15);
  const knobR = knobL.clone();
  knobR.position.x = 0.125;

  standGroup.add(
    rearBar, armL, armR, stagePlate, stageSupport,
    levelRing, levelFace, colBase, column, rack, colCap,
    carriage, knobShaft, knobL, knobR
  );
  registerInstrumentPart(root, standGroup, partsMeta.visc_stand_base, handles);

  // 2. MOTORIZED SENSING HEAD & TORQUE TRANSDUCER (+Y)
  const headGroup = new THREE.Group();
  const headY = 0.74;
  // Horizontal boom arm joining carriage to sensing head
  const boom = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.078, 0.24), slateMat);
  boom.position.set(0, headY - 0.02, -0.02);

  // Main upper viscometer head enclosure
  const headBody = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.28, 0.28), bodyWhite);
  headBody.position.set(0, headY, 0.10);
  const headCrown = new THREE.Mesh(new THREE.BoxGeometry(0.292, 0.052, 0.292), navyMat);
  headCrown.position.set(0, headY + 0.15, 0.10);
  const headStripe = new THREE.Mesh(new THREE.BoxGeometry(0.286, 0.022, 0.286), tealMat);
  headStripe.position.set(0, headY - 0.10, 0.10);

  // Side cooling vent grooves
  for (let i = 0; i < 3; i++) {
    const slotL = new THREE.Mesh(new THREE.BoxGeometry(0.008, 0.014, 0.14), slateMat);
    slotL.position.set(-0.142, headY + 0.01 + i * 0.032, 0.08);
    const slotR = slotL.clone();
    slotR.position.x = 0.142;
    headGroup.add(slotL, slotR);
  }

  // Bottom stainless torque transducer coupling hub
  const transducerBase = new THREE.Mesh(new THREE.CylinderGeometry(0.048, 0.038, 0.06, 18), steelMat);
  transducerBase.position.set(0, headY - 0.165, 0.10);
  const chuckNut = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.020, 0.04, 12), slateMat);
  chuckNut.position.set(0, headY - 0.21, 0.10);

  headGroup.add(boom, headBody, headCrown, headStripe, transducerBase, chuckNut);
  registerInstrumentPart(root, headGroup, partsMeta.visc_sensing_head, handles);

  // 3. TILTED TOUCHSCREEN — cP / %Torque / RPM (+Z, +Y)
  const uiGroup = new THREE.Group();
  const scrPivot = new THREE.Group();
  scrPivot.position.set(0, headY + 0.02, 0.258);
  scrPivot.rotation.x = -0.18;
  const bezel = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.155, 0.028), navyMat);
  const bezelTrim = new THREE.Mesh(new THREE.BoxGeometry(0.266, 0.012, 0.032), tealMat);
  bezelTrim.position.set(0, -0.078, 0);
  const lcd = new THREE.Mesh(
    new THREE.PlaneGeometry(0.228, 0.116),
    new THREE.MeshBasicMaterial({ map: createViscometerScreenTexture() })
  );
  lcd.position.set(0, 0.004, 0.016);
  scrPivot.add(bezel, bezelTrim, lcd);
  uiGroup.add(scrPivot);
  registerInstrumentPart(root, uiGroup, partsMeta.visc_touchscreen, handles);

  // 4. GUARD LEG & INTERCHANGEABLE SPINDLES (-X, +Z)
  const spindleGroup = new THREE.Group();
  // Quick-connect spindle shaft descending into beaker fluid
  const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.007, 0.007, 0.34, 10), steelMat);
  shaft.position.set(0, headY - 0.38, 0.10);
  const immersionRing = new THREE.Mesh(new THREE.TorusGeometry(0.0085, 0.0022, 6, 12), tealMat);
  immersionRing.rotation.x = Math.PI / 2;
  immersionRing.position.set(0, headY - 0.44, 0.10);
  // Disc/cylindrical RV/LV spindle bob inside fluid
  const bob = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.036, 0.018, 20), steelMat);
  bob.position.set(0, 0.225, 0.10);
  const bobStem = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, 0.07, 14), steelMat);
  bobStem.position.set(0, 0.26, 0.10);

  // Signature U-shaped protective guard leg wrapping around spindle
  const guardCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-0.056, headY - 0.19, 0.10),
    new THREE.Vector3(-0.056, 0.18, 0.10),
    new THREE.Vector3(-0.032, 0.155, 0.10),
    new THREE.Vector3(0.032, 0.155, 0.10),
    new THREE.Vector3(0.056, 0.18, 0.10),
    new THREE.Vector3(0.056, headY - 0.19, 0.10),
  ]);
  const guardLeg = new THREE.Mesh(new THREE.TubeGeometry(guardCurve, 28, 0.0065, 8, false), steelMat);

  // Spare cylindrical spindle resting on left arm rack
  const spareShaft = new THREE.Mesh(new THREE.CylinderGeometry(0.0055, 0.0055, 0.16, 8), steelMat);
  spareShaft.position.set(-0.20, baseTopY + 0.085, 0.18);
  const spareCyl = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.048, 12), steelMat);
  spareCyl.position.set(-0.20, baseTopY + 0.03, 0.18);

  spindleGroup.add(shaft, immersionRing, bob, bobStem, guardLeg, spareShaft, spareCyl);
  registerInstrumentPart(root, spindleGroup, partsMeta.visc_guard_spindle, handles);

  // 5. GLASS SAMPLE BEAKER & TEST FLUID (+Z)
  const beakerGroup = new THREE.Group();
  const bBaseY = footH + 0.030; // sits flush on stagePlate top (0.072)
  const bH = 0.28;
  const bR = 0.112;

  const beakerWall = new THREE.Mesh(
    new THREE.CylinderGeometry(bR, bR, bH, 28, 1, true),
    glassMat
  );
  beakerWall.position.set(0, bBaseY + bH / 2, 0.10);
  const beakerBottom = new THREE.Mesh(new THREE.CylinderGeometry(bR, bR, 0.012, 24), glassMat);
  beakerBottom.position.set(0, bBaseY + 0.006, 0.10);
  const beakerRim = new THREE.Mesh(new THREE.TorusGeometry(bR, 0.007, 8, 28), glassMat);
  beakerRim.rotation.x = Math.PI / 2;
  beakerRim.position.set(0, bBaseY + bH, 0.10);

  // Viscous amber test liquid
  const fluidH = 0.22;
  const fluid = new THREE.Mesh(new THREE.CylinderGeometry(bR - 0.008, bR - 0.008, fluidH, 24), amberFluidMat);
  fluid.position.set(0, bBaseY + 0.012 + fluidH / 2, 0.10);

  // Volume graduation marks
  for (let i = 1; i <= 4; i++) {
    const tick = new THREE.Mesh(new THREE.BoxGeometry(0.028, 0.005, 0.005), navyMat);
    tick.position.set(-0.04, bBaseY + i * 0.055, 0.10 + bR + 0.002);
    beakerGroup.add(tick);
  }

  beakerGroup.add(beakerWall, beakerBottom, beakerRim, fluid);
  registerInstrumentPart(root, beakerGroup, partsMeta.visc_sample_beaker, handles);

  // 6. SIDE RTD TEMPERATURE PROBE & BRACKET (+X, +Z)
  const rtdGroup = new THREE.Group();
  const rtdBracket = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.024, 0.032), slateMat);
  rtdBracket.position.set(0.11, headY - 0.28, 0.05);
  const rtdClamp = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.016, 0.042, 12), cyanMat);
  rtdClamp.position.set(0.085, headY - 0.28, 0.08);
  const rtdRod = new THREE.Mesh(new THREE.CylinderGeometry(0.0055, 0.0055, 0.30, 10), steelMat);
  rtdRod.position.set(0.085, 0.31, 0.08);
  const rtdHandle = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.055, 10), navyMat);
  rtdHandle.position.set(0.085, 0.485, 0.08);

  // Curved RTD lead wire back to sensing head
  const wireCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0.085, 0.51, 0.08),
    new THREE.Vector3(0.145, 0.56, 0.06),
    new THREE.Vector3(0.145, 0.62, 0.09),
    new THREE.Vector3(0.125, headY - 0.11, 0.10),
  ]);
  const wire = new THREE.Mesh(new THREE.TubeGeometry(wireCurve, 18, 0.0045, 6, false), cyanMat);

  rtdGroup.add(rtdBracket, rtdClamp, rtdRod, rtdHandle, wire);
  registerInstrumentPart(root, rtdGroup, partsMeta.visc_rtd_probe, handles);

  root.updateMatrixWorld(true);
  const boundingBox = new THREE.Box3().setFromObject(root);
  const triangleCount = countObjectTriangles(root);

  return { root, parts: handles, source: 'procedural', triangleCount, boundingBox };
}
