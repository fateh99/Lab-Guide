import * as THREE from 'three';
import type {
  Instrument3DAssembly,
  Instrument3DCameraPreset,
  Instrument3DPartHandle,
  Instrument3DPartMetadata,
} from '../../types/instrument3DModel';
import { countObjectTriangles, registerInstrumentPart } from '../instrument3DGlbLoader';

export const partsMeta: Record<string, Instrument3DPartMetadata> = {
  mpp_dual_base: {
    id: 'mpp_dual_base',
    nameAr: 'قاعدة الوحدتين والهيكل الخارجي لغلاية التحضير',
    nameEn: 'Dual Base & Insulated Preparator Body',
    roleAr:
      'قاعدة موحّدة متينة تجمع غلاية تحضير الأوساط المعزولة على اليسار مع برج رصّ وصب أطباق بتري الآلي على اليمين لضمان نقل عقيم متكامل.',
    roleEn:
      'Unified chassis pairing the insulated left-side media preparator shell with the right-side automated Petri dish stacker-pourer pedestal.',
    specsAr: 'قاعدة مزدوجة • عزل حراري • إطار أبيض/كحلي',
    specsEn: 'Unified Dual Base • Insulated Kettle Shell • White/Navy',
    accentHex: '#1E293B',
    explodeOffset: [0, 0, 0],
  },
  mpp_pressure_lid: {
    id: 'mpp_pressure_lid',
    nameAr: 'الغطاء العلوي المحكم ومقياس الضغط ومنفذ المكملات',
    nameEn: 'Interlocked Pressure Lid, Gauge & Additive Port',
    roleAr:
      'غطاء علوي محكم القفل مزوّد بمقابض إحكام ومقياس ضغط ميكانيكي ومستشعر حرارة ومنفذ إضافة المكملات المعقمة بعد التعقيم.',
    roleEn:
      'Interlocked stainless pressure lid equipped with locking hand-knobs, analog pressure gauge, thermowell port, and aseptic additive septum.',
    specsAr: 'إغلاق محكم 121 °C • مقياس ضغط • منفذ إضافة معقم',
    specsEn: 'Interlocked 121 °C Lid • Pressure Gauge • Additive Port',
    accentHex: '#0284C7',
    explodeOffset: [-0.12, 0.22, 0.0],
  },
  mpp_kettle_stirrer: {
    id: 'mpp_kettle_stirrer',
    nameAr: 'الوعاء الداخلي ومحرّك التقليب المغناطيسي',
    nameEn: 'Stainless Kettle Vessel & Magnetic Stirrer',
    roleAr:
      'وعاء داخلي من الفولاذ المقاوم للصدأ يحوي الوسط الغذائي السائل مع عمود ومحرّك تقليب مغناطيسي يمنع التكتّل والاحتراق أثناء التسخين والتبريد.',
    roleEn:
      'Internal welded stainless steel kettle holding liquid agar medium with a bottom magnetic stirrer keeping solutes homogeneously dispersed.',
    specsAr: 'وعاء من الفولاذ المقاوم للصدأ • تقليب مغناطيسي • توزيع حراري متجانس',
    specsEn: 'Stainless Vessel • Magnetic Stir Bar • Uniform Mixing',
    accentHex: '#D97706',
    explodeOffset: [-0.14, 0.04, 0.20],
  },
  mpp_peristaltic_tubing: {
    id: 'mpp_peristaltic_tubing',
    nameAr: 'المضخة التمعجية وأنبوب النقل السيليكوني المعقم',
    nameEn: 'Peristaltic Dosing Pump & Sterile Transfer Tubing',
    roleAr:
      'مضخة تمعجية دقيقة متموضعة بين الوحدتين تدفع الوسط المعقم عبر أنبوب سيليكون طبي شفاف من الغلاية مباشرةً إلى ذراع الصب دون تلوث.',
    roleEn:
      'Precision peristaltic dosing pump mounted between both modules transferring sterile agar through silicone tubing directly to the pouring nozzle.',
    specsAr: 'جرعة دقيقة • أنبوب سيليكون معقم • نقل مغلق',
    specsEn: 'Peristaltic Dosing • Sterile Silicone Line • Closed Path',
    accentHex: '#0D9488',
    explodeOffset: [0, 0.20, 0.04],
  },
  mpp_carousel_arm: {
    id: 'mpp_carousel_arm',
    nameAr: 'برج تكديس أطباق بتري وذراع الصب المعقمة',
    nameEn: 'Petri Dish Carousel Stacker & Sterile Pouring Arm',
    roleAr:
      'برج دوّار يضم كومة أطباق بتري فارغة 90 ملم مع ذراع صب آلية معقمة ترفع الغطاء وتصب حجم الوسط المحدّد داخل كل طبق آلياً.',
    roleEn:
      'Automated vertical carousel holding empty 90 mm Petri dishes paired with a sterile articulated pouring arm dispensing preset volumes.',
    specsAr: 'أطباق 90 ملم • رصّ عمودي آلي • صب عقيم',
    specsEn: '90 mm Stacker • Vertical Carousel • Sterile Pouring Arm',
    accentHex: '#38BDF8',
    explodeOffset: [0.14, 0.18, 0.0],
  },
  mpp_console_screen: {
    id: 'mpp_console_screen',
    nameAr: 'شاشة التحكم بالدورات (121 °C / 48 °C / 18 mL)',
    nameEn: 'Touchscreen Console — 121 °C / 48 °C / 18 mL',
    roleAr:
      'لوحة تحكم لمسية أمامية تعرض مرحلة التعقيم (121 °C) ودرجة التبريد والاستقرار للصب (48 °C) وحجم الجرعة المضبوط (18 mL) لكل طبق.',
    roleEn:
      'Front touchscreen console displaying sterilization setpoint (121 °C), holding temperature (48 °C), and automated pour dose (18 mL/plate).',
    specsAr: '121 °C تعقيم • 48 °C حفظ • 18 mL لكل طبق',
    specsEn: '121 °C Sterile • 48 °C Hold • 18 mL Dose',
    accentHex: '#06B6D4',
    explodeOffset: [0.12, 0.03, 0.22],
  },
};

export const cameraPreset: Instrument3DCameraPreset = {
  viewDirection: [1.55, 1.05, 3.35],
  fovDeg: 36,
  targetHeightFill: 0.64,
  usableHeightMarginFactor: 0.94,
  targetWidthFill: 0.86,
};

function createConsoleTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 192;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#071522';
    ctx.fillRect(0, 0, 512, 192);
    ctx.strokeStyle = '#06b6d4';
    ctx.lineWidth = 5;
    ctx.strokeRect(8, 8, 496, 176);

    ctx.fillStyle = '#2dd4bf';
    ctx.font = 'bold 20px ui-monospace, monospace';
    ctx.fillText('MEDIA PREP  •  AUTO POURER', 24, 42);

    ctx.fillStyle = '#f97316';
    ctx.font = 'bold 34px ui-monospace, monospace';
    ctx.fillText('121 °C', 24, 98);

    ctx.fillStyle = '#38bdf8';
    ctx.font = 'bold 34px ui-monospace, monospace';
    ctx.fillText('HOLD 48 °C', 180, 98);

    ctx.fillStyle = '#e0f2fe';
    ctx.font = 'bold 30px ui-monospace, monospace';
    ctx.fillText('DOSE: 18 mL', 24, 152);

    ctx.fillStyle = '#22c55e';
    ctx.font = 'bold 22px ui-monospace, monospace';
    ctx.fillText('● STERILE READY', 274, 150);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  return tex;
}

function createPressureGaugeTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 128;
  canvas.height = 128;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#f8fafc';
    ctx.beginPath();
    ctx.arc(64, 64, 60, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = '#0f172a';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(64, 64, 56, 0, Math.PI * 2);
    ctx.stroke();

    // Scale arcs
    ctx.strokeStyle = '#0d9488';
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.arc(64, 64, 42, Math.PI * 0.8, Math.PI * 1.75);
    ctx.stroke();

    ctx.strokeStyle = '#dc2626';
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.arc(64, 64, 42, Math.PI * 1.75, Math.PI * 2.2);
    ctx.stroke();

    // Needle pointing near ~1.1 bar
    ctx.strokeStyle = '#0f172a';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(64, 64);
    ctx.lineTo(84, 34);
    ctx.stroke();

    ctx.fillStyle = '#0f172a';
    ctx.beginPath();
    ctx.arc(64, 64, 6, 0, Math.PI * 2);
    ctx.fill();
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

export function build(): Instrument3DAssembly {
  const root = new THREE.Group();
  root.name = 'generic_media_preparator_pourer_procedural';
  const handles: Instrument3DPartHandle[] = [];

  // Shared materials
  const bodyWhite = new THREE.MeshStandardMaterial({
    color: '#eef2f6',
    roughness: 0.4,
    metalness: 0.08,
  });
  const navyShell = new THREE.MeshStandardMaterial({
    color: '#1b2b42',
    roughness: 0.45,
    metalness: 0.25,
  });
  const tealAccent = new THREE.MeshStandardMaterial({
    color: '#0d9488',
    roughness: 0.32,
    metalness: 0.24,
  });
  const steelMat = new THREE.MeshStandardMaterial({
    color: '#c2ccd6',
    roughness: 0.26,
    metalness: 0.84,
  });
  const darkSteel = new THREE.MeshStandardMaterial({
    color: '#334155',
    roughness: 0.45,
    metalness: 0.6,
  });
  const rubberBlack = new THREE.MeshStandardMaterial({
    color: '#151e29',
    roughness: 0.85,
    metalness: 0.05,
  });
  const clearPlastic = new THREE.MeshStandardMaterial({
    color: '#d8f3ff',
    transparent: true,
    opacity: 0.32,
    roughness: 0.1,
    metalness: 0.04,
    depthWrite: false,
  });
  const tubeMat = new THREE.MeshStandardMaterial({
    color: '#e0f7fa',
    transparent: true,
    opacity: 0.58,
    roughness: 0.22,
    metalness: 0.0,
    depthWrite: false,
  });
  const agarAmber = new THREE.MeshStandardMaterial({
    color: '#f5be4f',
    transparent: true,
    opacity: 0.72,
    roughness: 0.2,
    metalness: 0.0,
    depthWrite: false,
  });

  // ── 1) Dual Base & Insulated Preparator Body (fixed) ─────────────
  const baseGroup = new THREE.Group();
  baseGroup.name = 'mpp_dual_base';

  // Rubber feet touching y = 0
  const footGeo = new THREE.CylinderGeometry(0.032, 0.036, 0.022, 14);
  for (const [fx, fz] of [
    [-0.46, -0.22],
    [0.46, -0.22],
    [-0.46, 0.22],
    [0.46, 0.22],
    [0, -0.22],
    [0, 0.22],
  ]) {
    const foot = new THREE.Mesh(footGeo, rubberBlack);
    foot.position.set(fx, 0.011, fz);
    baseGroup.add(foot);
  }

  // Unified dual chassis plinth (total width = 1.06)
  const plinth = new THREE.Mesh(new THREE.BoxGeometry(1.06, 0.085, 0.54), navyShell);
  plinth.position.set(0, 0.064, 0);
  baseGroup.add(plinth);

  const plinthTrim = new THREE.Mesh(new THREE.BoxGeometry(1.068, 0.014, 0.548), tealAccent);
  plinthTrim.position.set(0, 0.104, 0);
  baseGroup.add(plinthTrim);

  // Left: Insulated cylindrical Media Preparator housing
  const leftShell = new THREE.Mesh(new THREE.CylinderGeometry(0.225, 0.23, 0.44, 30), bodyWhite);
  leftShell.position.set(-0.27, 0.33, -0.01);
  baseGroup.add(leftShell);

  const leftCollar = new THREE.Mesh(new THREE.CylinderGeometry(0.238, 0.238, 0.032, 30), navyShell);
  leftCollar.position.set(-0.27, 0.545, -0.01);
  baseGroup.add(leftCollar);

  const leftBaseBand = new THREE.Mesh(new THREE.CylinderGeometry(0.234, 0.234, 0.022, 30), tealAccent);
  leftBaseBand.position.set(-0.27, 0.14, -0.01);
  baseGroup.add(leftBaseBand);

  // Side cooling louvers & carry handles
  const sideBar = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.14, 0.09), steelMat);
  sideBar.position.set(-0.50, 0.36, -0.01);
  baseGroup.add(sideBar);

  // Right: Stacker-Pourer pedestal deck
  const rightDeck = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.072, 0.44), bodyWhite);
  rightDeck.position.set(0.27, 0.148, -0.01);
  baseGroup.add(rightDeck);

  // Filling stage plate on right pedestal
  const fillStage = new THREE.Mesh(new THREE.CylinderGeometry(0.115, 0.125, 0.022, 26), darkSteel);
  fillStage.position.set(0.18, 0.194, 0.05);
  baseGroup.add(fillStage);

  // Central pump mounting bridge
  const centerBridge = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.20, 0.22), bodyWhite);
  centerBridge.position.set(0.0, 0.208, -0.02);
  baseGroup.add(centerBridge);

  registerInstrumentPart(root, baseGroup, partsMeta.mpp_dual_base, handles);

  // ── 2) Interlocked Pressure Lid, Gauge & Additive Port (-X, +Y) ──
  const lidGroup = new THREE.Group();
  lidGroup.name = 'mpp_pressure_lid';

  const lidBase = new THREE.Mesh(new THREE.CylinderGeometry(0.222, 0.23, 0.036, 30), steelMat);
  lidBase.position.set(-0.27, 0.578, -0.01);
  lidGroup.add(lidBase);

  const lidDome = new THREE.Mesh(
    new THREE.SphereGeometry(0.205, 28, 12, 0, Math.PI * 2, 0, Math.PI * 0.42),
    bodyWhite
  );
  lidDome.scale.set(1, 0.45, 1);
  lidDome.position.set(-0.27, 0.585, -0.01);
  lidGroup.add(lidDome);

  // 4 radial interlock hand-knobs
  const knobGeo = new THREE.CylinderGeometry(0.02, 0.014, 0.048, 12);
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) / 2 + Math.PI / 4;
    const knob = new THREE.Mesh(knobGeo, navyShell);
    knob.position.set(
      -0.27 + Math.cos(ang) * 0.198,
      0.605,
      -0.01 + Math.sin(ang) * 0.198
    );
    lidGroup.add(knob);
  }

  // Analog pressure gauge
  const gaugeStem = new THREE.Mesh(new THREE.CylinderGeometry(0.01, 0.01, 0.068, 12), steelMat);
  gaugeStem.position.set(-0.34, 0.675, -0.05);
  lidGroup.add(gaugeStem);

  const gaugeBody = new THREE.Mesh(new THREE.CylinderGeometry(0.044, 0.044, 0.024, 22), navyShell);
  gaugeBody.rotation.x = Math.PI / 2;
  gaugeBody.position.set(-0.34, 0.72, -0.045);
  lidGroup.add(gaugeBody);

  const gaugeFace = new THREE.Mesh(
    new THREE.CircleGeometry(0.038, 22),
    new THREE.MeshBasicMaterial({ map: createPressureGaugeTexture() })
  );
  gaugeFace.position.set(-0.34, 0.72, -0.031);
  lidGroup.add(gaugeFace);

  // Aseptic additive port cap + discharge flange
  const additivePort = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.028, 0.052, 16), tealAccent);
  additivePort.position.set(-0.20, 0.662, 0.045);
  lidGroup.add(additivePort);

  const outletStub = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.018, 0.055, 14), steelMat);
  outletStub.position.set(-0.18, 0.66, -0.08);
  lidGroup.add(outletStub);

  registerInstrumentPart(root, lidGroup, partsMeta.mpp_pressure_lid, handles);

  // ── 3) Stainless Kettle Vessel & Magnetic Stirrer (-X, +Z) ──────
  const kettleGroup = new THREE.Group();
  kettleGroup.name = 'mpp_kettle_stirrer';

  const vessel = new THREE.Mesh(new THREE.CylinderGeometry(0.186, 0.186, 0.36, 26), steelMat);
  vessel.position.set(-0.27, 0.335, -0.01);
  kettleGroup.add(vessel);

  const agarFill = new THREE.Mesh(new THREE.CylinderGeometry(0.172, 0.172, 0.24, 24), agarAmber);
  agarFill.position.set(-0.27, 0.295, -0.01);
  kettleGroup.add(agarFill);

  // Magnetic stir bar & hub at vessel floor
  const stirHub = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.042, 0.025, 16), navyShell);
  stirHub.position.set(-0.27, 0.175, -0.01);
  kettleGroup.add(stirHub);

  const stirBar = new THREE.Mesh(new THREE.BoxGeometry(0.145, 0.018, 0.024), bodyWhite);
  stirBar.position.set(-0.27, 0.195, -0.01);
  stirBar.rotation.y = 0.52;
  kettleGroup.add(stirBar);

  // Internal Pt100 thermowell probe
  const probe = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, 0.28, 10), darkSteel);
  probe.position.set(-0.37, 0.35, 0.02);
  kettleGroup.add(probe);

  registerInstrumentPart(root, kettleGroup, partsMeta.mpp_kettle_stirrer, handles);

  // ── 4) Peristaltic Dosing Pump & Sterile Transfer Tubing (+Y) ────
  const pumpGroup = new THREE.Group();
  pumpGroup.name = 'mpp_peristaltic_tubing';

  const pumpBody = new THREE.Mesh(new THREE.BoxGeometry(0.125, 0.12, 0.13), navyShell);
  pumpBody.position.set(0.0, 0.368, -0.02);
  pumpGroup.add(pumpBody);

  // Clear roller head cover on front face
  const rollerCover = new THREE.Mesh(
    new THREE.CylinderGeometry(0.046, 0.046, 0.042, 20),
    clearPlastic
  );
  rollerCover.rotation.x = Math.PI / 2;
  rollerCover.position.set(0.0, 0.372, 0.06);
  pumpGroup.add(rollerCover);

  // 3 stainless pinch rollers inside pump head
  const rollerGeo = new THREE.CylinderGeometry(0.011, 0.011, 0.032, 12);
  for (let r = 0; r < 3; r++) {
    const a = (r * Math.PI * 2) / 3;
    const roller = new THREE.Mesh(rollerGeo, steelMat);
    roller.rotation.x = Math.PI / 2;
    roller.position.set(Math.cos(a) * 0.024, 0.372 + Math.sin(a) * 0.024, 0.056);
    pumpGroup.add(roller);
  }

  // Sterile silicone transfer tubing from kettle lid through pump over to right pouring nozzle
  const tubeCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-0.18, 0.675, -0.08),
    new THREE.Vector3(-0.10, 0.64, -0.06),
    new THREE.Vector3(-0.048, 0.44, 0.055),
    new THREE.Vector3(0.0, 0.335, 0.068),
    new THREE.Vector3(0.048, 0.44, 0.055),
    new THREE.Vector3(0.115, 0.49, 0.045),
    new THREE.Vector3(0.175, 0.375, 0.05),
  ]);
  const tubeMesh = new THREE.Mesh(
    new THREE.TubeGeometry(tubeCurve, 34, 0.01, 10, false),
    tubeMat
  );
  pumpGroup.add(tubeMesh);

  registerInstrumentPart(root, pumpGroup, partsMeta.mpp_peristaltic_tubing, handles);

  // ── 5) Petri Dish Carousel Stacker & Sterile Pouring Arm (+X, +Y) ─
  const stackerGroup = new THREE.Group();
  stackerGroup.name = 'mpp_carousel_arm';

  // Vertical tower spine
  const towerPost = new THREE.Mesh(new THREE.BoxGeometry(0.075, 0.56, 0.14), navyShell);
  towerPost.position.set(0.35, 0.46, -0.10);
  stackerGroup.add(towerPost);

  const towerCap = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.032, 0.16), tealAccent);
  towerCap.position.set(0.35, 0.75, -0.10);
  stackerGroup.add(towerCap);

  // Guide rods enclosing the vertical stack of empty 90 mm Petri dishes
  const rodGeo = new THREE.CylinderGeometry(0.007, 0.007, 0.44, 10);
  for (let i = 0; i < 3; i++) {
    const a = (i * Math.PI * 2) / 3 + 0.35;
    const rod = new THREE.Mesh(rodGeo, steelMat);
    rod.position.set(
      0.345 + Math.cos(a) * 0.088,
      0.405,
      0.065 + Math.sin(a) * 0.088
    );
    stackerGroup.add(rod);
  }

  // Stacked empty Petri dishes inside carousel column
  const dishGeo = new THREE.CylinderGeometry(0.076, 0.076, 0.022, 22);
  const dishRimGeo = new THREE.TorusGeometry(0.076, 0.003, 6, 24);
  for (let d = 0; d < 9; d++) {
    const dy = 0.215 + d * 0.036;
    const dish = new THREE.Mesh(dishGeo, clearPlastic);
    dish.position.set(0.345, dy, 0.065);
    stackerGroup.add(dish);
    const rim = new THREE.Mesh(dishRimGeo, steelMat);
    rim.rotation.x = Math.PI / 2;
    rim.position.set(0.345, dy + 0.011, 0.065);
    stackerGroup.add(rim);
  }

  // Active Petri dish at filling station containing poured golden agar
  const activeDish = new THREE.Mesh(dishGeo, clearPlastic);
  activeDish.position.set(0.18, 0.218, 0.05);
  stackerGroup.add(activeDish);

  const pouredAgar = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 0.011, 20), agarAmber);
  pouredAgar.position.set(0.18, 0.214, 0.05);
  stackerGroup.add(pouredAgar);

  // Articulated sterile pouring arm over the active filling bay
  const armPivot = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.022, 0.16, 14), steelMat);
  armPivot.position.set(0.18, 0.365, -0.09);
  stackerGroup.add(armPivot);

  const armBoom = new THREE.Mesh(new THREE.BoxGeometry(0.042, 0.028, 0.16), bodyWhite);
  armBoom.position.set(0.18, 0.415, -0.02);
  stackerGroup.add(armBoom);

  const nozzleTip = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.008, 0.065, 14), tealAccent);
  nozzleTip.position.set(0.18, 0.362, 0.05);
  stackerGroup.add(nozzleTip);

  registerInstrumentPart(root, stackerGroup, partsMeta.mpp_carousel_arm, handles);

  // ── 6) Touchscreen Console (121 °C / 48 °C / 18 mL) (+X, +Z) ─────
  const consoleGroup = new THREE.Group();
  consoleGroup.name = 'mpp_console_screen';

  const panelBox = new THREE.Mesh(new THREE.BoxGeometry(0.30, 0.12, 0.048), navyShell);
  panelBox.position.set(0.02, 0.135, 0.278);
  panelBox.rotation.x = -0.34;
  consoleGroup.add(panelBox);

  const lcd = new THREE.Mesh(
    new THREE.PlaneGeometry(0.268, 0.098),
    new THREE.MeshBasicMaterial({ map: createConsoleTexture() })
  );
  lcd.position.set(0.02, 0.136, 0.304);
  lcd.rotation.x = -0.34;
  consoleGroup.add(lcd);

  // Compact tactile start/stop buttons beside console
  const btnGeo = new THREE.CylinderGeometry(0.014, 0.016, 0.018, 14);
  const greenBtn = new THREE.Mesh(
    btnGeo,
    new THREE.MeshStandardMaterial({ color: '#10b981', roughness: 0.35 })
  );
  greenBtn.rotation.x = Math.PI / 2 - 0.34;
  greenBtn.position.set(0.215, 0.122, 0.29);
  consoleGroup.add(greenBtn);

  const redBtn = new THREE.Mesh(
    btnGeo,
    new THREE.MeshStandardMaterial({ color: '#ef4444', roughness: 0.35 })
  );
  redBtn.rotation.x = Math.PI / 2 - 0.34;
  redBtn.position.set(0.26, 0.122, 0.29);
  consoleGroup.add(redBtn);

  registerInstrumentPart(root, consoleGroup, partsMeta.mpp_console_screen, handles);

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
