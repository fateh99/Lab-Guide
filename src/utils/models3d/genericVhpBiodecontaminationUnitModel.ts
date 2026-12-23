import * as THREE from 'three';
import type {
  Instrument3DAssembly,
  Instrument3DCameraPreset,
  Instrument3DPartHandle,
  Instrument3DPartMetadata,
} from '../../types/instrument3DModel';
import { countObjectTriangles, registerInstrumentPart } from '../instrument3DGlbLoader';

export const partsMeta: Record<string, Instrument3DPartMetadata> = {
  vhp_mobile_base: {
    id: 'vhp_mobile_base',
    nameAr: 'الهيكل المتنقل والعجلات ووحدة التوجيه الخلفية',
    nameEn: 'Mobile Enclosure, Casters & Airflow Base',
    roleAr:
      'عربة/وحدة تعقيم متنقلة للغرف النظيفة والعازلات قائمة على أربع عجلات قابلة للقفل مع مقابض دفع ومسارات تدفق هواء خلفية.',
    roleEn:
      'Wheeled cleanroom mobile stainless/white cabinet fitted with four locking casters, push handle, and rear process airflow intake base.',
    specsAr: 'عجلات قفل • هيكل غرف نظيفة • لمسة سماوية Aqua',
    specsEn: 'Locking Casters • Cleanroom Frame • Rear Airflow',
    accentHex: '#1E293B',
    explodeOffset: [0, 0, 0],
  },
  vhp_vapor_nozzle: {
    id: 'vhp_vapor_nozzle',
    nameAr: 'فوهة/رأس نشر البخار العلوي ومنفذ العازل',
    nameEn: 'Vapor Distribution Nozzle & Isolator Port',
    roleAr:
      'برج توزيع بخار دوّار علوي بفوهات جانبية متماثلة لنشر بخار فوق أكسيد الهيدروجين بشكل متجانس داخل الغرفة النظيفة أو العازل.',
    roleEn:
      'Elevated rotating vapor distribution turret with radial dispersion nozzles delivering uniform H₂O₂ vapor into cleanrooms or isolators.',
    specsAr: 'نشر بخار 360° • منفذ توصيل عازل • فولاذ 316L',
    specsEn: '360° Vapor Turret • Isolator Port • 316L Stainless',
    accentHex: '#06B6D4',
    explodeOffset: [0, 0.18, 0],
  },
  vhp_h2o2_cartridge: {
    id: 'vhp_h2o2_cartridge',
    nameAr: 'عبوة محلول فوق أكسيد الهيدروجين 35% ومضخة التغذية',
    nameEn: '35% H₂O₂ Cartridge Bottle & Metering Pump',
    roleAr:
      'عبوة سائل فوق أكسيد الهيدروجين (35% H₂O₂) مرئية جزئياً خلف نافذة أمامية ومتصلة بمضخة تغذية دقيقة لتنظيم معدل الحقن بالجرام/دقيقة.',
    roleEn:
      'Semi-transparent 35% H₂O₂ liquid cartridge bottle seated in a front recessed bay and coupled to a precision peristaltic metering pump.',
    specsAr: 'H₂O₂ تركيز 35% • مضخة تغذية دقيقة • قراءة RFID/مستوى',
    specsEn: '35% H₂O₂ Bottle • Metering Pump • Level Window',
    accentHex: '#38BDF8',
    explodeOffset: [-0.20, 0.04, 0.18],
  },
  vhp_vaporizer_catalyst: {
    id: 'vhp_vaporizer_catalyst',
    nameAr: 'وحدة المبخّر الحراري والسخان والمرشح الحفّاز',
    nameEn: 'Flash Vaporizer Block & Catalytic Aeration Converter',
    roleAr:
      'كتلة مبخّر فوري تحوّل محلول H₂O₂ إلى بخار جاف متجانس، إلى جانب محوّل حفّاز لتكسير البخار إلى ماء وأكسجين خلال طور التهوية الآمنة.',
    roleEn:
      'Thermal flash vaporizer converting liquid H₂O₂ into dry vapor, paired with a catalytic aeration converter decomposing residual vapor to O₂ + H₂O.',
    specsAr: 'تبخير فوري جاف • محوّل حفّاز للتهوية • أمان <1 ppm',
    specsEn: 'Flash Vaporizer • Catalytic Converter • Safe Aeration',
    accentHex: '#F59E0B',
    explodeOffset: [0.20, 0.12, 0],
  },
  vhp_door_ui_tower: {
    id: 'vhp_door_ui_tower',
    nameAr: 'لوحة الخدمة الأمامية وشاشة التحكم وعمود الإنذار الضوئي',
    nameEn: 'Service Door, Touchscreen & Status Tower',
    roleAr:
      'واجهة الخدمة الأمامية المزوّدة بشاشة لمس تعرض طور التعقيم (Decontaminate) وتركيز ppm H₂O₂ مع عمود إشارة ضوئي علوي ثلاثي الألوان.',
    roleEn:
      'Front control panel integrating the Phase: Decontaminate / ppm H₂O₂ touchscreen and an overhead tri-color signal tower beacon.',
    specsAr: 'Decontaminate / ppm H₂O₂ • برج إشارة ضوئي • 21 CFR',
    specsEn: 'Touchscreen UI • Signal Light Tower • Cleanroom Cycle',
    accentHex: '#0D9488',
    explodeOffset: [0, 0.06, 0.22],
  },
};

export const cameraPreset: Instrument3DCameraPreset = {
  viewDirection: [1.82, 0.86, 3.12],
  fovDeg: 36,
  targetHeightFill: 0.68,
  usableHeightMarginFactor: 0.94,
  targetWidthFill: 0.84,
};

function createVhpScreenTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 480;
  canvas.height = 240;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#07131e';
    ctx.fillRect(0, 0, 480, 240);
    ctx.strokeStyle = '#06b6d4';
    ctx.lineWidth = 5;
    ctx.strokeRect(8, 8, 464, 224);

    ctx.fillStyle = '#0891b2';
    ctx.fillRect(18, 18, 444, 34);
    ctx.fillStyle = '#f8fafc';
    ctx.font = 'bold 16px ui-monospace, monospace';
    ctx.fillText('VHP BIODECONTAMINATION UNIT', 28, 41);

    ctx.fillStyle = '#2dd4bf';
    ctx.font = 'bold 26px ui-monospace, monospace';
    ctx.fillText('PHASE: DECONTAMINATE', 26, 92);

    ctx.fillStyle = '#38bdf8';
    ctx.font = 'bold 58px ui-monospace, monospace';
    ctx.fillText('640', 26, 160);
    ctx.fillStyle = '#94a3b8';
    ctx.font = 'bold 28px ui-monospace, monospace';
    ctx.fillText('ppm H₂O₂', 164, 156);

    ctx.fillStyle = '#34d399';
    ctx.font = 'bold 18px ui-monospace, monospace';
    ctx.fillText('● 35% CARTRIDGE OK  •  6-LOG TARGET', 26, 206);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  return tex;
}

export function build(): Instrument3DAssembly {
  const root = new THREE.Group();
  root.name = 'generic_vhp_biodecontamination_unit_procedural';
  const handles: Instrument3DPartHandle[] = [];

  const bodyWhite = new THREE.MeshStandardMaterial({ color: 0xecf1f7, roughness: 0.26, metalness: 0.24 });
  const silverMat = new THREE.MeshStandardMaterial({ color: 0xdbe3ec, roughness: 0.18, metalness: 0.88 });
  const navyMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.42, metalness: 0.34 });
  const slateMat = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.46, metalness: 0.40 });
  const aquaMat = new THREE.MeshStandardMaterial({ color: 0x06b6d4, roughness: 0.24, metalness: 0.22 });
  const tealMat = new THREE.MeshStandardMaterial({ color: 0x0d9488, roughness: 0.28, metalness: 0.22 });
  const amberMat = new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.32, metalness: 0.24 });
  const rubberMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.90 });

  const bottleGlassMat = new THREE.MeshStandardMaterial({
    color: 0xe0f2fe,
    transparent: true,
    opacity: 0.42,
    roughness: 0.10,
    depthWrite: false,
    side: THREE.DoubleSide,
  });
  const h2o2FluidMat = new THREE.MeshStandardMaterial({
    color: 0x38bdf8,
    transparent: true,
    opacity: 0.56,
    roughness: 0.12,
    depthWrite: false,
  });
  const beaconGreen = new THREE.MeshStandardMaterial({
    color: 0x34d399,
    emissive: 0x10b981,
    emissiveIntensity: 0.65,
    roughness: 0.2,
  });
  const beaconAmber = new THREE.MeshStandardMaterial({
    color: 0xfbbf24,
    emissive: 0xf59e0b,
    emissiveIntensity: 0.55,
    roughness: 0.2,
  });

  // 4 locking swivel casters strictly grounded at minY = 0.000
  const wheelR = 0.042;
  const casterH = wheelR * 2 + 0.018; // 0.102

  // 1. MOBILE ENCLOSURE, CASTERS & AIRFLOW BASE (FIXED)
  const baseGroup = new THREE.Group();
  [
    [-0.21, -0.18],
    [0.21, -0.18],
    [-0.21, 0.18],
    [0.21, 0.18],
  ].forEach(([cx, cz]) => {
    const wheel = new THREE.Mesh(new THREE.CylinderGeometry(wheelR, wheelR, 0.026, 16), rubberMat);
    wheel.rotation.z = Math.PI / 2;
    wheel.position.set(cx, wheelR, cz);
    const fork = new THREE.Mesh(new THREE.BoxGeometry(0.036, 0.048, 0.044), steelMatOrSilver(silverMat));
    fork.position.set(cx, wheelR + 0.034, cz);
    baseGroup.add(wheel, fork);
  });

  const lowerSkirt = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.10, 0.48), navyMat);
  lowerSkirt.position.set(0, casterH + 0.05, 0);
  const mainBody = new THREE.Mesh(new THREE.BoxGeometry(0.54, 0.58, 0.46), bodyWhite);
  mainBody.position.set(0, casterH + 0.39, 0);
  const topCrown = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.048, 0.48), navyMat);
  topCrown.position.set(0, casterH + 0.695, 0);
  const aquaBelt = new THREE.Mesh(new THREE.BoxGeometry(0.566, 0.024, 0.486), aquaMat);
  aquaBelt.position.set(0, casterH + 0.108, 0);

  // Rear push handle bar
  const pushBar = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.42, 10), silverMat);
  pushBar.rotation.z = Math.PI / 2;
  pushBar.position.set(0, casterH + 0.64, -0.28);
  [-0.18, 0.18].forEach((hx) => {
    const strut = new THREE.Mesh(new THREE.BoxGeometry(0.018, 0.018, 0.07), navyMat);
    strut.position.set(hx, casterH + 0.64, -0.25);
    baseGroup.add(strut);
  });

  // Recessed front window pocket frame for H2O2 cartridge
  const pocketBack = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.30, 0.06), slateMat);
  pocketBack.position.set(-0.10, casterH + 0.31, 0.21);

  baseGroup.add(lowerSkirt, mainBody, topCrown, aquaBelt, pushBar, pocketBack);
  registerInstrumentPart(root, baseGroup, partsMeta.vhp_mobile_base, handles);

  // 2. VAPOR DISTRIBUTION NOZZLE & ISOLATOR PORT (+Y)
  const nozGroup = new THREE.Group();
  const topY = casterH + 0.72;
  const riser = new THREE.Mesh(new THREE.CylinderGeometry(0.068, 0.082, 0.12, 18), silverMat);
  riser.position.set(-0.04, topY + 0.06, 0);
  const turret = new THREE.Mesh(new THREE.CylinderGeometry(0.088, 0.078, 0.08, 20), navyMat);
  turret.position.set(-0.04, topY + 0.15, 0);
  const capDome = new THREE.Mesh(new THREE.CylinderGeometry(0.056, 0.084, 0.036, 18), aquaMat);
  capDome.position.set(-0.04, topY + 0.205, 0);
  // 4 radial dispersion nozzles
  [0, Math.PI / 2, Math.PI, Math.PI * 1.5].forEach((a) => {
    const jet = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.018, 0.065, 10), silverMat);
    jet.rotation.z = Math.PI / 2;
    jet.rotation.y = a;
    jet.position.set(-0.04 + Math.cos(a) * 0.095, topY + 0.15, -Math.sin(a) * 0.095);
    nozGroup.add(jet);
  });
  nozGroup.add(riser, turret, capDome);
  registerInstrumentPart(root, nozGroup, partsMeta.vhp_vapor_nozzle, handles);

  // 3. 35% H₂O₂ CARTRIDGE BOTTLE & METERING PUMP (-X, +Z)
  const h2o2Group = new THREE.Group();
  const bottle = new THREE.Mesh(new THREE.CylinderGeometry(0.068, 0.068, 0.22, 18), bottleGlassMat);
  bottle.position.set(-0.10, casterH + 0.28, 0.22);
  const fluid = new THREE.Mesh(new THREE.CylinderGeometry(0.060, 0.060, 0.15, 16), h2o2FluidMat);
  fluid.position.set(-0.10, casterH + 0.25, 0.22);
  const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.036, 0.034, 14), aquaMat);
  cap.position.set(-0.10, casterH + 0.405, 0.22);
  // Metering pump block mounted alongside cartridge
  const pump = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.036, 0.048, 14), navyMat);
  pump.rotation.x = Math.PI / 2;
  pump.position.set(0.04, casterH + 0.28, 0.24);
  h2o2Group.add(bottle, fluid, cap, pump);
  registerInstrumentPart(root, h2o2Group, partsMeta.vhp_h2o2_cartridge, handles);

  // 4. FLASH VAPORIZER BLOCK & CATALYTIC AERATION CONVERTER (+X, +Y)
  const vapGroup = new THREE.Group();
  const vapBlock = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.22, 0.24), amberMat);
  vapBlock.position.set(0.20, casterH + 0.44, -0.02);
  const catDrum = new THREE.Mesh(new THREE.CylinderGeometry(0.068, 0.068, 0.24, 16), silverMat);
  catDrum.position.set(0.20, casterH + 0.22, -0.06);
  const catRing = new THREE.Mesh(new THREE.TorusGeometry(0.070, 0.009, 8, 16), tealMat);
  catRing.rotation.x = Math.PI / 2;
  catRing.position.set(0.20, casterH + 0.30, -0.06);
  vapGroup.add(vapBlock, catDrum, catRing);
  registerInstrumentPart(root, vapGroup, partsMeta.vhp_vaporizer_catalyst, handles);

  // 5. SERVICE DOOR, TOUCHSCREEN & STATUS TOWER (+Z)
  const uiGroup = new THREE.Group();
  // Touchscreen tilted on upper front face
  const scrPivot = new THREE.Group();
  scrPivot.position.set(0.02, casterH + 0.56, 0.248);
  scrPivot.rotation.x = -0.22;
  const bezel = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.175, 0.026), navyMat);
  const trim = new THREE.Mesh(new THREE.BoxGeometry(0.368, 0.014, 0.032), aquaMat);
  trim.position.set(0, -0.088, 0);
  const lcd = new THREE.Mesh(new THREE.PlaneGeometry(0.32, 0.145), new THREE.MeshBasicMaterial({ map: createVhpScreenTexture() }));
  lcd.position.set(0, 0.004, 0.015);
  scrPivot.add(bezel, trim, lcd);

  // Tri-color status signal tower mounted on right top corner
  const tPole = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.016, 0.09, 12), silverMat);
  tPole.position.set(0.18, topY + 0.045, 0.12);
  const segG = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.024, 0.042, 14), beaconGreen);
  segG.position.set(0.18, topY + 0.105, 0.12);
  const segA = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.024, 0.042, 14), beaconAmber);
  segA.position.set(0.18, topY + 0.148, 0.12);
  const segCap = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.014, 14), navyMat);
  segCap.position.set(0.18, topY + 0.176, 0.12);

  uiGroup.add(scrPivot, tPole, segG, segA, segCap);
  registerInstrumentPart(root, uiGroup, partsMeta.vhp_door_ui_tower, handles);

  root.updateMatrixWorld(true);
  const boundingBox = new THREE.Box3().setFromObject(root);
  const triangleCount = countObjectTriangles(root);

  return { root, parts: handles, source: 'procedural', triangleCount, boundingBox };
}

function steelMatOrSilver(mat: THREE.MeshStandardMaterial): THREE.MeshStandardMaterial {
  return mat;
}
