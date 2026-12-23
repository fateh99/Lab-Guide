import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { DRACOLoader } from 'three/examples/jsm/loaders/DRACOLoader.js';

export const PILOT_DEFAULT_GLB_PATH = '/models/pilot-instrument.glb';
export const PILOT_DEFAULT_DRACO_PATH = 'https://www.gstatic.com/draco/versioned/decoders/1.5.7/';

export interface PilotPartMetadata {
  id: string;
  nameAr: string;
  nameEn: string;
  roleAr: string;
  roleEn: string;
  specsAr: string;
  specsEn: string;
  accentHex: string;
  explodeOffset: [number, number, number];
}

export interface PilotPartHandle {
  id: string;
  object: THREE.Object3D;
  meta: PilotPartMetadata;
  restPosition: THREE.Vector3;
  explodeVector: THREE.Vector3;
  meshes: THREE.Mesh[];
}

export interface PilotLoadedAssembly {
  root: THREE.Group;
  parts: PilotPartHandle[];
  source: 'glb' | 'procedural';
  triangleCount: number;
  boundingBox: THREE.Box3;
}

const PILOT_PARTS_META: Record<string, PilotPartMetadata> = {
  base_chassis: {
    id: 'base_chassis',
    nameAr: 'الهيكل الأساسي وحوض الصرف',
    nameEn: 'Base Chassis & Waste Manifold',
    roleAr:
      'يوفر قاعدة صلبة متزنة تقلل الاهتزازات الميكانيكية ويحتوي على حوض احتواء التسربات وتوجيه خط الصرف لحماية وحدات الجهاز.',
    roleEn:
      'Provides a rigid vibration-damped foundation with an integrated leak-containment drip tray and drain manifold protecting stacked modules.',
    specsAr: 'ألمنيوم مؤكسد • أرجل موازنة مطاطية • مصرف مدمج',
    specsEn: 'Anodized Aluminum • Leveling Feet • Drain Port',
    accentHex: '#64748B',
    explodeOffset: [0, -0.34, 0],
  },
  uv_dad_detector: {
    id: 'uv_dad_detector',
    nameAr: 'كاشف الأشعة فوق البنفسجية (UV/DAD)',
    nameEn: 'UV-DAD Photodiode Detector',
    roleAr:
      'يقيس امتصاص المركبات المفصولة للضوء عند أطوال موجية محددة داخل خلية التدفق الضوئية لتحويل التركيز إلى إشارة كروماتوغرافية.',
    roleEn:
      'Measures optical absorbance of eluting analytes across UV-Vis wavelengths inside a micro flow-cell to generate the chromatogram.',
    specsAr: 'نطاق 190–640 nm • مصباح D2/W • خلية تدفق كوارتز',
    specsEn: '190–640 nm • D2/W Lamp • Quartz Flow Cell',
    accentHex: '#0D9488',
    explodeOffset: [0.58, -0.14, 0.14],
  },
  column_oven: {
    id: 'column_oven',
    nameAr: 'فرن العمود والعمود التحليلي (C18)',
    nameEn: 'Column Compartment & C18 Column',
    roleAr:
      'يحافظ على ثبات درجة حرارة العمود التحليلي لتقليل تغيرات اللزوجة وضمان ثبات زمن الاحتجاز وجودة الفصل الكروماتوغرافي.',
    roleEn:
      'Maintains tightly regulated thermal stability around the C18 analytical column to stabilize backpressure and retention times.',
    specsAr: 'تحكم 10–80 °C • عمود C18 بقطر 4.6 mm • ملفات تسخين مسبق',
    specsEn: '10–80 °C Control • 4.6 mm C18 Column • Pre-heater',
    accentHex: '#F59E0B',
    explodeOffset: [-0.62, 0.04, 0.18],
  },
  autosampler: {
    id: 'autosampler',
    nameAr: 'الحاقن الآلي وصينية العينات',
    nameEn: 'Autosampler & Vial Tray',
    roleAr:
      'يسحب حجماً دقيقاً ومتكرراً من كل قارورة عينة ويحقنه في مسار الطور المتحرك تحت ضغط مرتفع دون إيقاف التدفق.',
    roleEn:
      'Aspirates precise microliter aliquots from sample vials and injects them into the high-pressure mobile phase stream without stopping flow.',
    specsAr: 'دقة حقن 0.1–100 µL • صينية عينات مبرّدة • إبرة فولاذية',
    specsEn: '0.1–100 µL Injection • Vial Rack • Stainless Needle',
    accentHex: '#0284C7',
    explodeOffset: [0.64, 0.24, 0.22],
  },
  quaternary_pump: {
    id: 'quaternary_pump',
    nameAr: 'المضخة الرباعية عالية الضغط',
    nameEn: 'Quaternary High-Pressure Pump',
    roleAr:
      'تخلط ما يصل إلى أربعة مذيبات بنسب مبرمجة (متساوي أو متدرج) وتدفع الطور المتحرك بمعدل تدفق ثابت ضد مقاومة العمود.',
    roleEn:
      'Blends up to four solvents in isocratic or gradient ratios and delivers a pulse-free flow rate against high column backpressure.',
    specsAr: 'ضغط حتى 400–600 bar • تدفق 0.01–5.0 mL/min • مكبسان متعاكسان',
    specsEn: 'Up to 400–600 bar • 0.01–5.0 mL/min • Dual Piston',
    accentHex: '#14B8A6',
    explodeOffset: [-0.54, 0.42, -0.06],
  },
  vacuum_degasser: {
    id: 'vacuum_degasser',
    nameAr: 'وحدة نزع الغازات المفرغة',
    nameEn: 'Vacuum Degasser Module',
    roleAr:
      'تزيل الهواء والغازات المذابة من المذيبات قبل وصولها للمضخة لمنع تكون الفقاعات وتذبذب الضغط أو تشوش خط الأساس.',
    roleEn:
      'Continuously removes dissolved air from incoming solvents before the pump to prevent cavitation bubbles, pressure ripple, and baseline noise.',
    specsAr: '4 قنوات PTFE • فراغ مستمر • تقليل فقاعات المضخة',
    specsEn: '4 PTFE Channels • Continuous Vacuum • Anti-Bubble',
    accentHex: '#6366F1',
    explodeOffset: [0, 0.64, -0.08],
  },
  solvent_reservoir: {
    id: 'solvent_reservoir',
    nameAr: 'خزانات الطور المتحرك (A/B/C/D)',
    nameEn: 'Solvent Reservoir Tray & Bottles',
    roleAr:
      'تحتوي على مذيبات الطور المتحرك عالية النقاوة (ماء، أسيتونيتريل، ميثانول، محلول منظم) وتوصلها عبر مرشحات سحب إلى وحدة نزع الغازات.',
    roleEn:
      'Stores HPLC-grade mobile phase solvents (water, acetonitrile, methanol, buffer) feeding degasser inlets via sintered suction filters.',
    specsAr: '4 قوارير بوروسيليكات • أغطية GL45 • حوض احتواء انسكاب',
    specsEn: '4 Borosilicate Bottles • GL45 Caps • Spill Tray',
    accentHex: '#0EA5E9',
    explodeOffset: [0, 0.96, 0.0],
  },
};

function countSceneTriangles(root: THREE.Object3D): number {
  let tris = 0;
  root.traverse((obj) => {
    const mesh = obj as THREE.Mesh;
    if (!mesh.isMesh || !mesh.geometry) return;
    const geom = mesh.geometry;
    if (geom.index) {
      tris += geom.index.count / 3;
    } else {
      const pos = geom.getAttribute('position');
      if (pos) tris += pos.count / 3;
    }
  });
  return Math.round(tris);
}

/**
 * Generates a crisp OLED front-panel CanvasTexture for modular HPLC units.
 */
function createModuleScreenTexture(
  title: string,
  primaryReadout: string,
  secondaryLine: string,
  accentColor: string
): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 160;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#07111d';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Subtle scanline frame
    ctx.strokeStyle = 'rgba(20, 184, 166, 0.35)';
    ctx.lineWidth = 4;
    ctx.strokeRect(8, 8, canvas.width - 16, canvas.height - 16);

    // Accent strip
    ctx.fillStyle = accentColor;
    ctx.fillRect(20, 22, 10, canvas.height - 44);

    // Module title
    ctx.fillStyle = '#94a3b8';
    ctx.font = 'bold 24px ui-monospace, SFMono-Regular, Menlo, monospace';
    ctx.fillText(title, 46, 52);

    // Primary readout
    ctx.fillStyle = '#f8fafc';
    ctx.font = 'bold 46px ui-monospace, SFMono-Regular, Menlo, monospace';
    ctx.fillText(primaryReadout, 46, 104);

    // Secondary status text
    ctx.fillStyle = accentColor;
    ctx.font = '600 22px ui-monospace, SFMono-Regular, Menlo, monospace';
    ctx.fillText(secondaryLine, 46, 138);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  return tex;
}

/**
 * Generates a tiny crisp label sticker texture for solvent bottles.
 */
function createBottleLabelTexture(code: string, name: string, color: string): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 128;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#f8fafc';
    ctx.fillRect(0, 0, 256, 128);
    ctx.fillStyle = color;
    ctx.fillRect(0, 0, 256, 26);
    ctx.fillRect(0, 114, 256, 14);
    ctx.fillStyle = '#0f172a';
    ctx.font = 'bold 52px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(code, 128, 76);
    ctx.fillStyle = '#334155';
    ctx.font = 'bold 24px ui-monospace, monospace';
    ctx.fillText(name, 128, 104);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  return tex;
}

/**
 * Creates a soft baked radial contact shadow texture on the ground plane
 * (avoids dynamic shadow maps completely for low GPU cost on mobile).
 */
export function createSoftContactShadowPlane(isDarkMode: boolean): THREE.Mesh {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createRadialGradient(128, 128, 18, 128, 128, 124);
    const alphaCore = isDarkMode ? 0.58 : 0.28;
    const alphaMid = isDarkMode ? 0.26 : 0.12;
    grad.addColorStop(0, `rgba(2, 6, 23, ${alphaCore})`);
    grad.addColorStop(0.55, `rgba(2, 6, 23, ${alphaMid})`);
    grad.addColorStop(1, 'rgba(2, 6, 23, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 256, 256);
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  const geo = new THREE.PlaneGeometry(2.65, 2.25);
  geo.rotateX(-Math.PI / 2);
  const mat = new THREE.MeshBasicMaterial({
    map: texture,
    transparent: true,
    depthWrite: false,
  });
  const plane = new THREE.Mesh(geo, mat);
  plane.position.set(0, 0.002, 0);
  plane.name = '__contact_shadow__';
  plane.userData.ignoreRaycast = true;
  return plane;
}

function registerPart(
  root: THREE.Group,
  group: THREE.Group,
  meta: PilotPartMetadata,
  handles: PilotPartHandle[]
) {
  group.name = meta.id;
  group.userData.pilotPartId = meta.id;
  const meshes: THREE.Mesh[] = [];
  group.traverse((obj) => {
    if ((obj as THREE.Mesh).isMesh) {
      const mesh = obj as THREE.Mesh;
      mesh.castShadow = false;
      mesh.receiveShadow = false;
      mesh.userData.pilotPartId = meta.id;
      meshes.push(mesh);
    }
  });
  root.add(group);
  handles.push({
    id: meta.id,
    object: group,
    meta,
    restPosition: group.position.clone(),
    explodeVector: new THREE.Vector3(...meta.explodeOffset),
    meshes,
  });
}

function addRoundedCabinet(
  parent: THREE.Group,
  width: number,
  height: number,
  depth: number,
  yCenter: number,
  bodyMat: THREE.Material,
  bezelMat: THREE.Material,
  trimMat: THREE.Material,
  namePrefix: string
) {
  const body = new THREE.Mesh(new THREE.BoxGeometry(width, height, depth), bodyMat);
  body.position.set(0, yCenter, 0);
  body.name = `${namePrefix}_body`;
  parent.add(body);

  // Subtle recessed dark bezel framing the front face
  const bezel = new THREE.Mesh(
    new THREE.BoxGeometry(width - 0.04, height - 0.032, 0.032),
    bezelMat
  );
  bezel.position.set(0, yCenter, depth / 2 + 0.008);
  bezel.name = `${namePrefix}_bezel`;
  parent.add(bezel);

  // Side accent trim strips (left + right)
  const trimGeo = new THREE.BoxGeometry(0.022, height - 0.02, depth - 0.08);
  const leftTrim = new THREE.Mesh(trimGeo, trimMat);
  leftTrim.position.set(-width / 2 - 0.004, yCenter, 0);
  const rightTrim = new THREE.Mesh(trimGeo, trimMat);
  rightTrim.position.set(width / 2 + 0.004, yCenter, 0);
  parent.add(leftTrim, rightTrim);
}

/**
 * Adds a sleek front status LED indicator bar to a module.
 */
function addStatusLed(parent: THREE.Group, x: number, y: number, z: number, colorHex: string) {
  const led = new THREE.Mesh(
    new THREE.BoxGeometry(0.065, 0.014, 0.012),
    new THREE.MeshStandardMaterial({
      color: colorHex,
      emissive: colorHex,
      emissiveIntensity: 0.9,
      roughness: 0.3,
      metalness: 0.1,
    })
  );
  led.position.set(x, y, z);
  parent.add(led);
}

/**
 * Builds a lightweight, crisp Low-Poly composite procedural 3D HPLC 1260 stack.
 * Total geometry budget: ~1.5k–2.5k triangles — instantaneous on mobile WebGL.
 */
export function buildProceduralPilotHplc(): PilotLoadedAssembly {
  const root = new THREE.Group();
  root.name = 'pilot_hplc_procedural';
  const handles: PilotPartHandle[] = [];

  // Shared core PBR materials (varied roughness & metalness for authentic instrument contrast)
  const makeChassisMat = () =>
    new THREE.MeshStandardMaterial({
      color: 0xe6ecf2,
      roughness: 0.42,
      metalness: 0.14,
    });
  const makeBezelMat = () =>
    new THREE.MeshStandardMaterial({
      color: 0x1e293b,
      roughness: 0.52,
      metalness: 0.28,
    });
  const makeTrimMat = (hex: number) =>
    new THREE.MeshStandardMaterial({
      color: hex,
      roughness: 0.36,
      metalness: 0.45,
    });
  const makeSteelMat = () =>
    new THREE.MeshStandardMaterial({
      color: 0xcfd8e3,
      roughness: 0.24,
      metalness: 0.88,
    });
  const makeBrassMat = () =>
    new THREE.MeshStandardMaterial({
      color: 0xd4a44a,
      roughness: 0.28,
      metalness: 0.84,
    });
  const makeDarkRubberMat = () =>
    new THREE.MeshStandardMaterial({
      color: 0x111827,
      roughness: 0.88,
      metalness: 0.04,
    });

  // Note: Clone per-part primary materials slightly so highlighting one part does NOT tint sibling parts.
  const cabinetW = 1.18;
  const cabinetD = 0.88;

  // Stack vertical cursor (grounded strictly on y = 0)
  let curY = 0;

  // -------------------------------------------------------
  // 1. BASE CHASSIS & WASTE MANIFOLD
  // -------------------------------------------------------
  const baseGroup = new THREE.Group();
  const baseRubber = makeDarkRubberMat();
  const footGeo = new THREE.CylinderGeometry(0.068, 0.075, 0.045, 16);
  const footOffsets: [number, number][] = [
    [-0.48, -0.34],
    [0.48, -0.34],
    [-0.48, 0.34],
    [0.48, 0.34],
  ];
  footOffsets.forEach(([fx, fz]) => {
    const foot = new THREE.Mesh(footGeo, baseRubber);
    foot.position.set(fx, 0.0225, fz);
    baseGroup.add(foot);
  });
  curY += 0.045;

  const baseH = 0.12;
  const baseChassisMat = new THREE.MeshStandardMaterial({
    color: 0x334155,
    roughness: 0.56,
    metalness: 0.42,
  });
  const baseDeck = new THREE.Mesh(
    new THREE.BoxGeometry(cabinetW + 0.06, baseH, cabinetD + 0.06),
    baseChassisMat
  );
  baseDeck.position.set(0, curY + baseH / 2, 0);
  baseGroup.add(baseDeck);

  // Integrated front drain lip + waste port
  const dripTray = new THREE.Mesh(
    new THREE.BoxGeometry(0.76, 0.032, 0.08),
    makeBezelMat()
  );
  dripTray.position.set(0, curY + 0.032, (cabinetD + 0.06) / 2 + 0.02);
  baseGroup.add(dripTray);

  const wasteFitting = new THREE.Mesh(
    new THREE.CylinderGeometry(0.026, 0.026, 0.06, 14),
    makeSteelMat()
  );
  wasteFitting.rotation.x = Math.PI / 2;
  wasteFitting.position.set(-0.44, curY + baseH / 2, (cabinetD + 0.06) / 2 + 0.02);
  baseGroup.add(wasteFitting);

  const wasteTubeCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-0.44, curY + baseH / 2, (cabinetD + 0.06) / 2 + 0.05),
    new THREE.Vector3(-0.46, curY + 0.04, (cabinetD + 0.06) / 2 + 0.11),
    new THREE.Vector3(-0.48, 0.02, (cabinetD + 0.06) / 2 + 0.13),
  ]);
  const wasteTube = new THREE.Mesh(
    new THREE.TubeGeometry(wasteTubeCurve, 12, 0.011, 8, false),
    new THREE.MeshStandardMaterial({ color: 0x0d9488, roughness: 0.45, metalness: 0.1 })
  );
  baseGroup.add(wasteTube);

  registerPart(root, baseGroup, PILOT_PARTS_META.base_chassis, handles);
  curY += baseH + 0.012;

  // -------------------------------------------------------
  // 2. UV-DAD PHOTODIODE DETECTOR
  // -------------------------------------------------------
  const detH = 0.28;
  const detY = curY + detH / 2;
  const detGroup = new THREE.Group();
  addRoundedCabinet(
    detGroup,
    cabinetW,
    detH,
    cabinetD,
    detY,
    makeChassisMat(),
    makeBezelMat(),
    makeTrimMat(0x0d9488),
    'dad'
  );
  // Front OLED display
  const detScreen = new THREE.Mesh(
    new THREE.PlaneGeometry(0.46, 0.14),
    new THREE.MeshBasicMaterial({
      map: createModuleScreenTexture('DAD DETECTOR', 'λ 254 nm', '0.142 AU • READY', '#2dd4bf'),
    })
  );
  detScreen.position.set(-0.26, detY + 0.006, cabinetD / 2 + 0.027);
  detGroup.add(detScreen);

  // Recessed quartz flow-cell optical housing door
  const flowDoor = new THREE.Mesh(
    new THREE.BoxGeometry(0.36, 0.16, 0.025),
    new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.35, metalness: 0.55 })
  );
  flowDoor.position.set(0.28, detY, cabinetD / 2 + 0.022);
  detGroup.add(flowDoor);

  const flowLens = new THREE.Mesh(
    new THREE.CylinderGeometry(0.044, 0.044, 0.026, 20),
    new THREE.MeshPhysicalMaterial({
      color: 0x14b8a6,
      roughness: 0.08,
      metalness: 0.05,
      transparent: true,
      opacity: 0.72,
      ior: 1.47,
    })
  );
  flowLens.rotation.x = Math.PI / 2;
  flowLens.position.set(0.28, detY, cabinetD / 2 + 0.028);
  detGroup.add(flowLens);

  addStatusLed(detGroup, 0.49, detY + 0.095, cabinetD / 2 + 0.027, '#14b8a6');
  registerPart(root, detGroup, PILOT_PARTS_META.uv_dad_detector, handles);
  curY += detH + 0.014;

  // -------------------------------------------------------
  // 3. COLUMN COMPARTMENT & C18 ANALYTICAL COLUMN
  // -------------------------------------------------------
  const ovenH = 0.28;
  const ovenY = curY + ovenH / 2;
  const ovenGroup = new THREE.Group();
  addRoundedCabinet(
    ovenGroup,
    cabinetW,
    ovenH,
    cabinetD,
    ovenY,
    makeChassisMat(),
    makeBezelMat(),
    makeTrimMat(0xf59e0b),
    'oven'
  );

  // Recessed interior cavity behind tinted window
  const ovenCavity = new THREE.Mesh(
    new THREE.BoxGeometry(0.68, 0.17, 0.03),
    new THREE.MeshStandardMaterial({ color: 0x0b1220, roughness: 0.85, metalness: 0.1 })
  );
  ovenCavity.position.set(0.14, ovenY, cabinetD / 2 + 0.016);
  ovenGroup.add(ovenCavity);

  // Stainless steel C18 Analytical Column visible inside the oven
  const columnBody = new THREE.Mesh(
    new THREE.CylinderGeometry(0.026, 0.026, 0.44, 16),
    makeSteelMat()
  );
  columnBody.rotation.z = Math.PI / 2;
  columnBody.position.set(0.14, ovenY + 0.018, cabinetD / 2 + 0.034);
  ovenGroup.add(columnBody);

  const nutGeo = new THREE.CylinderGeometry(0.034, 0.034, 0.036, 6);
  nutGeo.rotateZ(Math.PI / 2);
  const nutLeft = new THREE.Mesh(nutGeo, makeBrassMat());
  nutLeft.position.set(-0.08, ovenY + 0.018, cabinetD / 2 + 0.034);
  const nutRight = new THREE.Mesh(nutGeo, makeBrassMat());
  nutRight.position.set(0.36, ovenY + 0.018, cabinetD / 2 + 0.034);
  ovenGroup.add(nutLeft, nutRight);

  // Color-coded column band (C18 amber collar)
  const colBand = new THREE.Mesh(
    new THREE.CylinderGeometry(0.0285, 0.0285, 0.075, 16),
    new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.32, metalness: 0.35 })
  );
  colBand.rotation.z = Math.PI / 2;
  colBand.position.set(0.14, ovenY + 0.018, cabinetD / 2 + 0.034);
  ovenGroup.add(colBand);

  // Tinted protective polycarbonate door pane (NO transmission pass for mobile speed)
  const ovenWindow = new THREE.Mesh(
    new THREE.BoxGeometry(0.68, 0.175, 0.012),
    new THREE.MeshPhysicalMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.22,
      roughness: 0.1,
      metalness: 0.1,
      depthWrite: false,
    })
  );
  ovenWindow.position.set(0.14, ovenY, cabinetD / 2 + 0.052);
  ovenGroup.add(ovenWindow);

  // Temperature OLED readout on left
  const ovenScreen = new THREE.Mesh(
    new THREE.PlaneGeometry(0.31, 0.125),
    new THREE.MeshBasicMaterial({
      map: createModuleScreenTexture('COL OVEN', '40.0 °C', 'C18 • STABLE', '#fbbf24'),
    })
  );
  ovenScreen.position.set(-0.37, ovenY, cabinetD / 2 + 0.027);
  ovenGroup.add(ovenScreen);

  addStatusLed(ovenGroup, 0.51, ovenY + 0.095, cabinetD / 2 + 0.027, '#f59e0b');
  registerPart(root, ovenGroup, PILOT_PARTS_META.column_oven, handles);
  curY += ovenH + 0.014;

  // -------------------------------------------------------
  // 4. AUTOSAMPLER & VIAL TRAY
  // -------------------------------------------------------
  const samH = 0.36;
  const samY = curY + samH / 2;
  const samGroup = new THREE.Group();
  addRoundedCabinet(
    samGroup,
    cabinetW,
    samH,
    cabinetD,
    samY,
    makeChassisMat(),
    makeBezelMat(),
    makeTrimMat(0x0284c7),
    'autosampler'
  );

  // Dark sample bay cavity
  const bay = new THREE.Mesh(
    new THREE.BoxGeometry(0.76, 0.23, 0.06),
    new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.78, metalness: 0.15 })
  );
  bay.position.set(-0.12, samY - 0.015, cabinetD / 2 + 0.015);
  samGroup.add(bay);

  // Sample vial tray base
  const trayBase = new THREE.Mesh(
    new THREE.BoxGeometry(0.66, 0.028, 0.065),
    new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.45, metalness: 0.55 })
  );
  trayBase.position.set(-0.12, samY - 0.1, cabinetD / 2 + 0.04);
  samGroup.add(trayBase);

  // Row of 8 miniature glass autosampler vials with colored crimp caps
  const vialGlassMat = new THREE.MeshPhysicalMaterial({
    color: 0xe0f2fe,
    roughness: 0.12,
    metalness: 0.04,
    transparent: true,
    opacity: 0.76,
  });
  const vialCapColors = [0x0d9488, 0x0284c7, 0xf59e0b, 0x0d9488, 0x0284c7, 0x6366f1, 0x0d9488, 0xf59e0b];
  const vialGeo = new THREE.CylinderGeometry(0.021, 0.021, 0.072, 10);
  const capGeo = new THREE.CylinderGeometry(0.022, 0.022, 0.018, 10);
  for (let i = 0; i < 8; i++) {
    const vx = -0.37 + i * 0.072;
    const vial = new THREE.Mesh(vialGeo, vialGlassMat);
    vial.position.set(vx, samY - 0.052, cabinetD / 2 + 0.042);
    const cap = new THREE.Mesh(
      capGeo,
      new THREE.MeshStandardMaterial({ color: vialCapColors[i], roughness: 0.35, metalness: 0.3 })
    );
    cap.position.set(vx, samY - 0.012, cabinetD / 2 + 0.042);
    samGroup.add(vial, cap);
  }

  // Stainless injection gantry rail + vertical needle tower
  const rail = new THREE.Mesh(new THREE.BoxGeometry(0.64, 0.022, 0.026), makeSteelMat());
  rail.position.set(-0.12, samY + 0.058, cabinetD / 2 + 0.042);
  const needleArm = new THREE.Mesh(new THREE.BoxGeometry(0.036, 0.12, 0.038), makeSteelMat());
  needleArm.position.set(-0.08, samY + 0.02, cabinetD / 2 + 0.048);
  samGroup.add(rail, needleArm);

  // Tinted front door shield
  const samDoor = new THREE.Mesh(
    new THREE.BoxGeometry(0.75, 0.225, 0.012),
    new THREE.MeshPhysicalMaterial({
      color: 0x0f172a,
      transparent: true,
      opacity: 0.26,
      roughness: 0.12,
      metalness: 0.08,
      depthWrite: false,
    })
  );
  samDoor.position.set(-0.12, samY - 0.015, cabinetD / 2 + 0.076);
  samGroup.add(samDoor);

  // Side control display
  const samScreen = new THREE.Mesh(
    new THREE.PlaneGeometry(0.24, 0.11),
    new THREE.MeshBasicMaterial({
      map: createModuleScreenTexture('AUTOSAMPLER', '20.0 µL', 'VIAL A1 • RUN', '#38bdf8'),
    })
  );
  samScreen.position.set(0.41, samY + 0.02, cabinetD / 2 + 0.027);
  samGroup.add(samScreen);

  addStatusLed(samGroup, 0.49, samY + 0.12, cabinetD / 2 + 0.027, '#38bdf8');
  registerPart(root, samGroup, PILOT_PARTS_META.autosampler, handles);
  curY += samH + 0.014;

  // -------------------------------------------------------
  // 5. QUATERNARY HIGH-PRESSURE PUMP
  // -------------------------------------------------------
  const pumpH = 0.30;
  const pumpY = curY + pumpH / 2;
  const pumpGroup = new THREE.Group();
  addRoundedCabinet(
    pumpGroup,
    cabinetW,
    pumpH,
    cabinetD,
    pumpY,
    makeChassisMat(),
    makeBezelMat(),
    makeTrimMat(0x14b8a6),
    'pump'
  );

  // Pump OLED screen
  const pumpScreen = new THREE.Mesh(
    new THREE.PlaneGeometry(0.46, 0.145),
    new THREE.MeshBasicMaterial({
      map: createModuleScreenTexture('QUAT PUMP', '1.00 mL/m', '184 BAR • A:60 B:40', '#14b8a6'),
    })
  );
  pumpScreen.position.set(-0.27, pumpY, cabinetD / 2 + 0.027);
  pumpGroup.add(pumpScreen);

  // Dual high-pressure stainless steel pump heads + check valves + purge knob
  const headGeo = new THREE.CylinderGeometry(0.058, 0.058, 0.075, 18);
  headGeo.rotateX(Math.PI / 2);
  const headL = new THREE.Mesh(headGeo, makeSteelMat());
  headL.position.set(0.16, pumpY + 0.02, cabinetD / 2 + 0.048);
  const headR = new THREE.Mesh(headGeo, makeSteelMat());
  headR.position.set(0.32, pumpY + 0.02, cabinetD / 2 + 0.048);
  pumpGroup.add(headL, headR);

  const valveGeo = new THREE.CylinderGeometry(0.018, 0.018, 0.055, 8);
  const vTopL = new THREE.Mesh(valveGeo, makeBrassMat());
  vTopL.position.set(0.16, pumpY + 0.088, cabinetD / 2 + 0.048);
  const vTopR = new THREE.Mesh(valveGeo, makeBrassMat());
  vTopR.position.set(0.32, pumpY + 0.088, cabinetD / 2 + 0.048);
  pumpGroup.add(vTopL, vTopR);

  // Connecting stainless steel capillary bridge
  const bridge = new THREE.Mesh(
    new THREE.CylinderGeometry(0.008, 0.008, 0.16, 8),
    makeSteelMat()
  );
  bridge.rotation.z = Math.PI / 2;
  bridge.position.set(0.24, pumpY + 0.095, cabinetD / 2 + 0.048);
  pumpGroup.add(bridge);

  // Black purge valve knob
  const purgeKnob = new THREE.Mesh(
    new THREE.CylinderGeometry(0.028, 0.026, 0.045, 14),
    makeDarkRubberMat()
  );
  purgeKnob.rotation.x = Math.PI / 2;
  purgeKnob.position.set(0.45, pumpY - 0.045, cabinetD / 2 + 0.044);
  pumpGroup.add(purgeKnob);

  addStatusLed(pumpGroup, 0.49, pumpY + 0.1, cabinetD / 2 + 0.027, '#14b8a6');
  registerPart(root, pumpGroup, PILOT_PARTS_META.quaternary_pump, handles);
  curY += pumpH + 0.014;

  // -------------------------------------------------------
  // 6. VACUUM DEGASSER MODULE
  // -------------------------------------------------------
  const degH = 0.17;
  const degY = curY + degH / 2;
  const degGroup = new THREE.Group();
  addRoundedCabinet(
    degGroup,
    cabinetW,
    degH,
    cabinetD,
    degY,
    makeChassisMat(),
    makeBezelMat(),
    makeTrimMat(0x6366f1),
    'degasser'
  );

  // 4 PTFE inlet port fittings (A, B, C, D)
  const portColors = [0x0d9488, 0x0284c7, 0xf59e0b, 0x64748b];
  for (let i = 0; i < 4; i++) {
    const px = -0.34 + i * 0.22;
    const port = new THREE.Mesh(
      new THREE.CylinderGeometry(0.022, 0.022, 0.042, 12),
      new THREE.MeshStandardMaterial({ color: portColors[i], roughness: 0.32, metalness: 0.38 })
    );
    port.rotation.x = Math.PI / 2;
    port.position.set(px, degY - 0.01, cabinetD / 2 + 0.032);
    degGroup.add(port);
  }

  addStatusLed(degGroup, 0.49, degY + 0.035, cabinetD / 2 + 0.027, '#818cf8');
  registerPart(root, degGroup, PILOT_PARTS_META.vacuum_degasser, handles);
  curY += degH + 0.014;

  // -------------------------------------------------------
  // 7. SOLVENT RESERVOIR TRAY & 4 BOROSILICATE BOTTLES
  // -------------------------------------------------------
  const solGroup = new THREE.Group();
  const trayH = 0.055;
  const trayMat = new THREE.MeshStandardMaterial({
    color: 0x334155,
    roughness: 0.58,
    metalness: 0.25,
  });
  const solTray = new THREE.Mesh(
    new THREE.BoxGeometry(cabinetW - 0.04, trayH, cabinetD - 0.14),
    trayMat
  );
  solTray.position.set(0, curY + trayH / 2, -0.02);
  solGroup.add(solTray);

  // 4 HPLC Solvent Bottles
  const bottles = [
    { code: 'A', label: 'H2O', color: 0x0d9488, liquidColor: 0x2dd4bf, level: 0.78, capHex: '#0d9488' },
    { code: 'B', label: 'ACN', color: 0x0284c7, liquidColor: 0x38bdf8, level: 0.64, capHex: '#0284c7' },
    { code: 'C', label: 'MeOH', color: 0xf59e0b, liquidColor: 0xfbbf24, level: 0.48, capHex: '#f59e0b' },
    { code: 'D', label: 'BUFF', color: 0x64748b, liquidColor: 0x94a3b8, level: 0.85, capHex: '#64748b' },
  ];

  const bottleTopY = curY + trayH;
  bottles.forEach((b, idx) => {
    const bx = -0.36 + idx * 0.24;
    const bz = -0.04;
    const bH = 0.34;
    const r = 0.092;

    // Outer borosilicate bottle shell
    const glass = new THREE.Mesh(
      new THREE.CylinderGeometry(r, r, bH, 18),
      new THREE.MeshPhysicalMaterial({
        color: 0xf1f5f9,
        roughness: 0.08,
        metalness: 0.02,
        transparent: true,
        opacity: 0.34,
        depthWrite: false,
        ior: 1.47,
      })
    );
    glass.position.set(bx, bottleTopY + bH / 2, bz);
    solGroup.add(glass);

    // Liquid inside bottle
    const liqH = bH * 0.8 * b.level;
    const liquid = new THREE.Mesh(
      new THREE.CylinderGeometry(r - 0.011, r - 0.011, liqH, 16),
      new THREE.MeshStandardMaterial({
        color: b.liquidColor,
        roughness: 0.16,
        metalness: 0.05,
        transparent: true,
        opacity: 0.68,
      })
    );
    liquid.position.set(bx, bottleTopY + 0.01 + liqH / 2, bz);
    solGroup.add(liquid);

    // Shoulder neck + GL45 colored screw cap
    const shoulder = new THREE.Mesh(
      new THREE.CylinderGeometry(0.042, r, 0.065, 16),
      new THREE.MeshPhysicalMaterial({
        color: 0xe2e8f0,
        roughness: 0.12,
        transparent: true,
        opacity: 0.42,
        depthWrite: false,
      })
    );
    shoulder.position.set(bx, bottleTopY + bH + 0.032, bz);
    solGroup.add(shoulder);

    const cap = new THREE.Mesh(
      new THREE.CylinderGeometry(0.048, 0.048, 0.052, 16),
      new THREE.MeshStandardMaterial({ color: b.color, roughness: 0.34, metalness: 0.25 })
    );
    cap.position.set(bx, bottleTopY + bH + 0.085, bz);
    solGroup.add(cap);

    // Curved PTFE suction line toward front degasser edge
    const tubeCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(bx, bottleTopY + bH + 0.11, bz),
      new THREE.Vector3(bx, bottleTopY + bH + 0.18, bz + 0.12),
      new THREE.Vector3(bx, bottleTopY + 0.16, cabinetD / 2 - 0.02),
      new THREE.Vector3(-0.34 + idx * 0.22, curY - 0.03, cabinetD / 2 + 0.03),
    ]);
    const tube = new THREE.Mesh(
      new THREE.TubeGeometry(tubeCurve, 12, 0.006, 6, false),
      new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.4, metalness: 0.05 })
    );
    solGroup.add(tube);

    // Front sticker label (curved/flat badge)
    const labelTex = createBottleLabelTexture(b.code, b.label, b.capHex);
    const labelMesh = new THREE.Mesh(
      new THREE.PlaneGeometry(0.115, 0.058),
      new THREE.MeshBasicMaterial({ map: labelTex })
    );
    labelMesh.position.set(bx, bottleTopY + 0.17, bz + r + 0.003);
    solGroup.add(labelMesh);
  });

  registerPart(root, solGroup, PILOT_PARTS_META.solvent_reservoir, handles);

  // Measure final bounding box
  root.updateMatrixWorld(true);
  const boundingBox = new THREE.Box3().setFromObject(root);
  const triangleCount = countSceneTriangles(root);

  return {
    root,
    parts: handles,
    source: 'procedural',
    triangleCount,
    boundingBox,
  };
}

function matchGlbNameToMeta(rawName: string, index: number, offset: [number, number, number]): PilotPartMetadata {
  const n = rawName.toLowerCase();
  if (n.includes('solvent') || n.includes('bottle') || n.includes('reservoir')) {
    return { ...PILOT_PARTS_META.solvent_reservoir, id: rawName, explodeOffset: offset };
  }
  if (n.includes('degas')) {
    return { ...PILOT_PARTS_META.vacuum_degasser, id: rawName, explodeOffset: offset };
  }
  if (n.includes('pump')) {
    return { ...PILOT_PARTS_META.quaternary_pump, id: rawName, explodeOffset: offset };
  }
  if (n.includes('sample') || n.includes('inject') || n.includes('vial')) {
    return { ...PILOT_PARTS_META.autosampler, id: rawName, explodeOffset: offset };
  }
  if (n.includes('column') || n.includes('oven') || n.includes('thermo')) {
    return { ...PILOT_PARTS_META.column_oven, id: rawName, explodeOffset: offset };
  }
  if (n.includes('detect') || n.includes('dad') || n.includes('uv')) {
    return { ...PILOT_PARTS_META.uv_dad_detector, id: rawName, explodeOffset: offset };
  }
  if (n.includes('base') || n.includes('chassis') || n.includes('tray') || n.includes('waste')) {
    return { ...PILOT_PARTS_META.base_chassis, id: rawName, explodeOffset: offset };
  }

  const cleanLabel = rawName.replace(/[_-]+/g, ' ').trim() || `Sub-Assembly ${index + 1}`;
  return {
    id: rawName || `part_${index}`,
    nameAr: `الوحدة الفرعية: ${cleanLabel}`,
    nameEn: cleanLabel,
    roleAr: 'جزء فرعي مستقل من المجسم ثلاثي الأبعاد المستورد (GLB). يمكنك فحصه وتفكيكه عبر الشريط أدناه.',
    roleEn: 'Independent sub-assembly from the imported GLB model. Inspect and explode it using the slider below.',
    specsAr: 'مجسم GLB خارجي منخفض المضلعات',
    specsEn: 'External Low-Poly GLB Sub-Mesh',
    accentHex: '#0D9488',
    explodeOffset: offset,
  };
}

/**
 * Loads an optional external Low-Poly GLB/GLTF model with DRACOLoader support.
 * Normalizes scale (~2.1m max dimension), grounds min.y to y=0, and builds
 * programmatic radial/vertical explode offsets from each named child mesh/group.
 */
export function loadExternalPilotGlb(
  url: string,
  dracoDecoderPath: string = PILOT_DEFAULT_DRACO_PATH,
  signal?: AbortSignal
): Promise<PilotLoadedAssembly> {
  return new Promise((resolve, reject) => {
    const dracoLoader = new DRACOLoader();
    dracoLoader.setDecoderPath(dracoDecoderPath);

    const loader = new GLTFLoader();
    loader.setDRACOLoader(dracoLoader);

    const cleanupLoader = () => {
      dracoLoader.dispose();
    };

    if (signal?.aborted) {
      cleanupLoader();
      reject(new DOMException('Aborted', 'AbortError'));
      return;
    }

    const onAbort = () => {
      cleanupLoader();
      reject(new DOMException('Aborted', 'AbortError'));
    };
    signal?.addEventListener('abort', onAbort, { once: true });

    loader.load(
      url,
      (gltf) => {
        signal?.removeEventListener('abort', onAbort);
        cleanupLoader();

        const root = gltf.scene;
        root.name = 'pilot_hplc_glb';

        // Normalize scale & ground min.y at y = 0
        root.updateMatrixWorld(true);
        const rawBox = new THREE.Box3().setFromObject(root);
        const size = new THREE.Vector3();
        const center = new THREE.Vector3();
        rawBox.getSize(size);
        rawBox.getCenter(center);
        const maxDim = Math.max(size.x, size.y, size.z, 0.001);
        const targetDim = 2.15;
        const scale = targetDim / maxDim;

        root.scale.setScalar(scale);
        root.position.set(-center.x * scale, -rawBox.min.y * scale, -center.z * scale);
        root.updateMatrixWorld(true);

        const normBox = new THREE.Box3().setFromObject(root);
        const normCenter = new THREE.Vector3();
        normBox.getCenter(normCenter);

        // Identify separable sub-assemblies (prefer direct named children)
        const candidates: THREE.Object3D[] =
          root.children.length > 1
            ? root.children
            : root.children.length === 1 && root.children[0].children.length > 1
              ? root.children[0].children
              : [];

        const partsToUse: THREE.Object3D[] = [];
        if (candidates.length > 0) {
          candidates.forEach((c) => partsToUse.push(c));
        } else {
          root.traverse((obj) => {
            if ((obj as THREE.Mesh).isMesh) partsToUse.push(obj);
          });
        }

        const handles: PilotPartHandle[] = [];
        partsToUse.forEach((obj, idx) => {
          const partBox = new THREE.Box3().setFromObject(obj);
          const partCenter = new THREE.Vector3();
          partBox.getCenter(partCenter);
          const dir = partCenter.sub(normCenter);
          if (dir.lengthSq() < 1e-5) {
            dir.set((idx % 2 === 0 ? -1 : 1) * 0.4, 0.35 + idx * 0.12, 0);
          } else {
            dir.normalize().multiplyScalar(0.75);
            dir.y = Math.max(-0.35, dir.y * 1.15);
          }
          const offset: [number, number, number] = [dir.x, dir.y, dir.z];
          const meta = matchGlbNameToMeta(obj.name || `part_${idx + 1}`, idx, offset);
          obj.userData.pilotPartId = meta.id;
          const meshes: THREE.Mesh[] = [];
          obj.traverse((child) => {
            if ((child as THREE.Mesh).isMesh) {
              const m = child as THREE.Mesh;
              m.castShadow = false;
              m.receiveShadow = false;
              m.userData.pilotPartId = meta.id;
              meshes.push(m);
            }
          });
          handles.push({
            id: meta.id,
            object: obj,
            meta,
            restPosition: obj.position.clone(),
            explodeVector: new THREE.Vector3(...offset),
            meshes,
          });
        });

        resolve({
          root,
          parts: handles,
          source: 'glb',
          triangleCount: countSceneTriangles(root),
          boundingBox: normBox,
        });
      },
      undefined,
      (error) => {
        signal?.removeEventListener('abort', onAbort);
        cleanupLoader();
        reject(error);
      }
    );
  });
}
