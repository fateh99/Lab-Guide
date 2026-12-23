import * as THREE from 'three';
import type {
  Instrument3DAssembly,
  Instrument3DCameraPreset,
  Instrument3DPartHandle,
  Instrument3DPartMetadata,
} from '../../types/instrument3DModel';
import { countObjectTriangles, registerInstrumentPart } from '../instrument3DGlbLoader';

export const partsMeta: Record<string, Instrument3DPartMetadata> = {
  bd_reagent_bottle: {
    id: 'bd_reagent_bottle',
    nameAr: 'زجاجة الكاشف المرجعية والوصلة الملولبة',
    nameEn: 'Clear Borosilicate Bottle & Thread Adapter',
    roleAr:
      'زجاجة كاشف زجاجية شفافة مائلة للزرقة السماوية (تمييز واضح عن السحاحة الكهرمانية) مع حلقة محوّل GL45 محكمة الإغلاق لمنع التبخّر.',
    roleEn:
      'Clear sky-blue-tinted borosilicate reagent bottle distinguishing it from amber burettes, sealed with a threaded GL45 neck adapter.',
    specsAr: 'زجاج شفاف 1000 mL • سن GL45 • قاعدة عريضة ثابتة',
    specsEn: 'Clear 1000 mL Bottle • GL45 Adapter • Wide Stable Base',
    accentHex: '#0284C7',
    explodeOffset: [0, 0, 0],
  },
  bd_intake_tube: {
    id: 'bd_intake_tube',
    nameAr: 'أنبوب السحب التلسكوبي السفلي',
    nameEn: 'Telescoping Intake Tube',
    roleAr:
      'أنبوب سحب خامل من PTFE قابل لتعديل الطول ينحدر حتى قاع الزجاجة لضمان سحب آخر قطرة من الكاشف دون فقاعات هواء.',
    roleEn:
      'Height-adjustable inert PTFE suction tube extending to the bottle floor for bubble-free aspiration down to the last drop.',
    specsAr: 'مادة PTFE خاملة • طول تلسكوبي • طرف مشطوف للسحب',
    specsEn: 'Inert PTFE Tube • Telescoping Reach • Beveled Tip',
    accentHex: '#64748B',
    explodeOffset: [-0.36, 0.16, 0],
  },
  bd_glass_barrel: {
    id: 'bd_glass_barrel',
    nameAr: 'أسطوانة القياس الزجاجية المحمية ومكبس PTFE',
    nameEn: 'Safety-Coated Glass Barrel & PTFE Piston',
    roleAr:
      'قلب الموزّع الدقيق: أسطوانة زجاجية مدرّجة ومحمية بغلاف شفاف ينزلق داخلها مكبس PTFE بختم حلقي مانع للالتصاق والتسرّب.',
    roleEn:
      'Precision metering heart combining a safety-coated graduated borosilicate barrel and a low-friction PTFE plunger piston.',
    specsAr: 'أسطوانة محمية • مكبس PTFE ذاتي المسح • مدى 0.5–50 mL',
    specsEn: 'Safety Glass Barrel • Wiping PTFE Piston • 0.5–50 mL',
    accentHex: '#38BDF8',
    explodeOffset: [0, 0.32, 0],
  },
  bd_dispenser_sleeve: {
    id: 'bd_dispenser_sleeve',
    nameAr: 'غلاف الموزّع، منزلق ضبط الحجم والشاشة الرقمية',
    nameEn: 'Dispenser Sleeve, Volume Lock & Digital Readout',
    roleAr:
      'هيكل خارجي مريح باللونين الأبيض والفيروزي يضم منزلق قفل الحجم، صمام الأمان التدويري، وشاشة رقمية تعرض الحجم المضبوط بدقة (25.0 mL).',
    roleEn:
      'Ergonomic white-and-teal outer sleeve featuring the locking volume slide, pneumatic recirculation selector, and 25.0 mL digital readout.',
    specsAr: 'ضبط 25.0 mL • قفل حجم سريع • شاشة رقمية واضحة',
    specsEn: '25.0 mL Digital Readout • Quick Volume Lock • Teal Grip',
    accentHex: '#0D9488',
    explodeOffset: [0, 0.44, 0.24],
  },
  bd_discharge_tube: {
    id: 'bd_discharge_tube',
    nameAr: 'فوهة التفريغ القابلة للتعديل وغطاء الإغلاق',
    nameEn: 'Discharge Tube & Recirculation Safety Cap',
    roleAr:
      'فوهة صرف مائلة تدور بزاوية 360° مزودة بصمام إعادة تدوير هوائي لتنفيس الفقاعات داخل الزجاجة، وغطاء كبسي واقٍ من التقطير.',
    roleEn:
      'Angled discharge spout paired with a recirculation bypass elbow for zero-waste priming and a snap-on anti-drip closure cap.',
    specsAr: 'دوران 360° • تنفيس دون هدر • غطاء كبسي محكم',
    specsEn: '360° Discharge Spout • Zero-Waste Prime • Snap Safety Cap',
    accentHex: '#06B6D4',
    explodeOffset: [0.36, 0.22, 0.24],
  },
};

export const cameraPreset: Instrument3DCameraPreset = {
  viewDirection: [1.78, 0.92, 2.95],
  fovDeg: 36,
  targetHeightFill: 0.68,
  usableHeightMarginFactor: 0.94,
  targetWidthFill: 0.84,
};

function createBottleLabelTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 176;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#f8fafc';
    ctx.fillRect(0, 0, 512, 176);
    ctx.fillStyle = '#0284c7';
    ctx.fillRect(0, 0, 512, 26);
    ctx.fillStyle = '#0d9488';
    ctx.fillRect(0, 154, 512, 22);

    ctx.fillStyle = '#0f172a';
    ctx.font = 'bold 34px ui-sans-serif, system-ui, sans-serif';
    ctx.fillText('REAGENT • H₂O', 30, 82);
    ctx.fillStyle = '#0369a1';
    ctx.font = 'bold 22px ui-monospace, monospace';
    ctx.fillText('BUFFER pH 7.0  •  1000 mL', 30, 124);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  return tex;
}

function createDispenserLcdTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 320;
  canvas.height = 192;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#071422';
    ctx.fillRect(0, 0, 320, 192);
    ctx.strokeStyle = '#0d9488';
    ctx.lineWidth = 5;
    ctx.strokeRect(8, 8, 304, 176);

    ctx.fillStyle = '#94a3b8';
    ctx.font = 'bold 18px ui-monospace, monospace';
    ctx.fillText('DISPENSE VOLUME', 28, 44);

    ctx.fillStyle = '#38bdf8';
    ctx.font = 'bold 68px ui-monospace, monospace';
    ctx.fillText('25.0', 28, 120);
    ctx.fillStyle = '#2dd4bf';
    ctx.font = 'bold 28px ui-monospace, monospace';
    ctx.fillText('mL', 228, 114);

    ctx.fillStyle = '#cbd5e1';
    ctx.font = 'bold 16px ui-monospace, monospace';
    ctx.fillText('RANGE: 0.5 – 50 mL', 28, 162);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  return tex;
}

export function build(): Instrument3DAssembly {
  const root = new THREE.Group();
  root.name = 'generic_bottle_top_dispenser_procedural';
  const handles: Instrument3DPartHandle[] = [];

  const bodyWhite = new THREE.MeshStandardMaterial({ color: 0xf1f5f9, roughness: 0.3, metalness: 0.08 });
  const tealMat = new THREE.MeshStandardMaterial({ color: 0x0d9488, roughness: 0.28, metalness: 0.22 });
  const cyanMat = new THREE.MeshStandardMaterial({ color: 0x06b6d4, roughness: 0.28, metalness: 0.22 });
  const skyMat = new THREE.MeshStandardMaterial({ color: 0x38bdf8, roughness: 0.24, metalness: 0.2 });
  const navyMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.42, metalness: 0.28 });
  const steelMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.16, metalness: 0.9 });
  const ptfeMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.32, metalness: 0.02 });
  const bottleGlass = new THREE.MeshStandardMaterial({
    color: 0xbae6fd,
    transparent: true,
    opacity: 0.42,
    roughness: 0.08,
    depthWrite: false,
  });
  const barrelGlass = new THREE.MeshStandardMaterial({
    color: 0xe0f2fe,
    transparent: true,
    opacity: 0.5,
    roughness: 0.08,
    depthWrite: false,
  });
  const reagentLiq = new THREE.MeshStandardMaterial({
    color: 0x38bdf8,
    transparent: true,
    opacity: 0.46,
    roughness: 0.12,
    depthWrite: false,
  });
  const tubeTranslucent = new THREE.MeshStandardMaterial({
    color: 0xe2e8f0,
    transparent: true,
    opacity: 0.72,
    roughness: 0.25,
    depthWrite: false,
  });

  // 1. CLEAR SKY-BLUE BOROSILICATE BOTTLE & GL45 ADAPTER (FIXED)
  const bottleGroup = new THREE.Group();
  const bProfile = [
    new THREE.Vector2(0.0, 0.0),
    new THREE.Vector2(0.24, 0.0),
    new THREE.Vector2(0.265, 0.03),
    new THREE.Vector2(0.265, 0.38),
    new THREE.Vector2(0.115, 0.52),
    new THREE.Vector2(0.115, 0.585),
    new THREE.Vector2(0.128, 0.595),
  ];
  const bottleMesh = new THREE.Mesh(new THREE.LatheGeometry(bProfile, 26), bottleGlass);

  const liqMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.246, 0.246, 0.30, 24), reagentLiq);
  liqMesh.position.y = 0.165;

  const labelCyl = new THREE.Mesh(
    new THREE.CylinderGeometry(0.268, 0.268, 0.19, 26, 1, true, -0.8, 1.6),
    new THREE.MeshBasicMaterial({ map: createBottleLabelTexture(), side: THREE.DoubleSide })
  );
  labelCyl.position.y = 0.21;

  // GL45 threaded collar adapter
  const gl45Collar = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.145, 0.075, 22), tealMat);
  gl45Collar.position.y = 0.605;
  const gl45Step = new THREE.Mesh(new THREE.CylinderGeometry(0.115, 0.13, 0.038, 20), navyMat);
  gl45Step.position.y = 0.656;

  bottleGroup.add(bottleMesh, liqMesh, labelCyl, gl45Collar, gl45Step);
  registerInstrumentPart(root, bottleGroup, partsMeta.bd_reagent_bottle, handles);

  // 2. TELESCOPING INTAKE TUBE (-X, +Y)
  const intakeGroup = new THREE.Group();
  const upperIntake = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.28, 12), tubeTranslucent);
  upperIntake.position.set(0, 0.44, 0);
  const teleRing = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.028, 0.026, 12), tealMat);
  teleRing.position.set(0, 0.30, 0);
  const lowerIntake = new THREE.Mesh(new THREE.CylinderGeometry(0.017, 0.014, 0.29, 12), tubeTranslucent);
  lowerIntake.position.set(0, 0.16, 0);
  intakeGroup.add(upperIntake, teleRing, lowerIntake);
  registerInstrumentPart(root, intakeGroup, partsMeta.bd_intake_tube, handles);

  // 3. SAFETY-COATED GLASS BARREL & PTFE PISTON (+Y)
  const barrelGroup = new THREE.Group();
  const barrel = new THREE.Mesh(new THREE.CylinderGeometry(0.072, 0.072, 0.34, 20), barrelGlass);
  barrel.position.set(0, 0.84, 0);

  // PTFE piston head + stainless rod inside barrel
  const piston = new THREE.Mesh(new THREE.CylinderGeometry(0.062, 0.062, 0.056, 18), ptfeMat);
  piston.position.set(0, 0.80, 0);
  const wiper = new THREE.Mesh(new THREE.TorusGeometry(0.063, 0.008, 6, 18), cyanMat);
  wiper.rotation.x = Math.PI / 2;
  wiper.position.set(0, 0.825, 0);
  const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.016, 0.24, 12), steelMat);
  rod.position.set(0, 0.94, 0);

  // Simple tick lines
  for (let i = 0; i < 4; i++) {
    const tick = new THREE.Mesh(new THREE.BoxGeometry(0.036, 0.006, 0.008), navyMat);
    tick.position.set(0.045, 0.72 + i * 0.07, 0.062);
    barrelGroup.add(tick);
  }
  barrelGroup.add(barrel, piston, wiper, rod);
  registerInstrumentPart(root, barrelGroup, partsMeta.bd_glass_barrel, handles);

  // 4. DISPENSER SLEEVE, VOLUME LOCK & DIGITAL READOUT (+Y, +Z)
  const sleeveGroup = new THREE.Group();
  const lowerBlock = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.11, 0.24), bodyWhite);
  lowerBlock.position.set(0, 0.71, 0.01);

  const backShield = new THREE.Mesh(new THREE.CylinderGeometry(0.095, 0.095, 0.32, 20, 1, false, Math.PI * 0.35, Math.PI * 1.3), bodyWhite);
  backShield.position.set(0, 0.90, -0.01);

  const upperCrown = new THREE.Mesh(new THREE.CylinderGeometry(0.112, 0.115, 0.075, 22), tealMat);
  upperCrown.position.set(0, 1.07, 0);
  const plungerCap = new THREE.Mesh(new THREE.CylinderGeometry(0.096, 0.088, 0.052, 20), bodyWhite);
  plungerCap.position.set(0, 1.132, 0);

  // Front digital volume readout bezel (25.0 mL)
  const lcdBox = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.135, 0.055), navyMat);
  lcdBox.position.set(0, 0.87, 0.125);
  const lcdFace = new THREE.Mesh(
    new THREE.PlaneGeometry(0.19, 0.112),
    new THREE.MeshBasicMaterial({ map: createDispenserLcdTexture() })
  );
  lcdFace.position.set(0, 0.87, 0.155);

  // Side volume-lock slider tab & recirculation valve dial
  const lockTab = new THREE.Mesh(new THREE.BoxGeometry(0.048, 0.068, 0.062), skyMat);
  lockTab.position.set(-0.115, 0.87, 0.04);
  const recircDial = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.032, 0.046, 12), cyanMat);
  recircDial.rotation.z = Math.PI / 2;
  recircDial.position.set(0.135, 0.715, 0.04);

  sleeveGroup.add(lowerBlock, backShield, upperCrown, plungerCap, lcdBox, lcdFace, lockTab, recircDial);
  registerInstrumentPart(root, sleeveGroup, partsMeta.bd_dispenser_sleeve, handles);

  // 5. DISCHARGE TUBE & RECIRCULATION SAFETY CAP (+X, +Z)
  const spoutGroup = new THREE.Group();
  const spoutNut = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.036, 0.048, 12), tealMat);
  spoutNut.rotation.z = Math.PI / 2;
  spoutNut.position.set(0.13, 0.715, 0.04);

  const spoutCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0.135, 0.715, 0.04),
    new THREE.Vector3(0.28, 0.73, 0.06),
    new THREE.Vector3(0.36, 0.68, 0.09),
    new THREE.Vector3(0.38, 0.56, 0.10),
  ]);
  const spoutMesh = new THREE.Mesh(new THREE.TubeGeometry(spoutCurve, 16, 0.016, 10, false), ptfeMat);
  const safetyCap = new THREE.Mesh(new THREE.CylinderGeometry(0.026, 0.022, 0.055, 12), skyMat);
  safetyCap.position.set(0.38, 0.54, 0.10);

  // Small recirculation bypass return elbow
  const bypass = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, 0.09, 10), steelMat);
  bypass.rotation.z = -0.35;
  bypass.position.set(0.115, 0.64, -0.02);

  spoutGroup.add(spoutNut, spoutMesh, safetyCap, bypass);
  registerInstrumentPart(root, spoutGroup, partsMeta.bd_discharge_tube, handles);

  root.updateMatrixWorld(true);
  const boundingBox = new THREE.Box3().setFromObject(root);
  const triangleCount = countObjectTriangles(root);

  return { root, parts: handles, source: 'procedural', triangleCount, boundingBox };
}
