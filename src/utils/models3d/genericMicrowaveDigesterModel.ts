import * as THREE from 'three';
import type {
  Instrument3DAssembly,
  Instrument3DCameraPreset,
  Instrument3DPartHandle,
  Instrument3DPartMetadata,
} from '../../types/instrument3DModel';
import { countObjectTriangles, registerInstrumentPart } from '../instrument3DGlbLoader';

export const partsMeta: Record<string, Instrument3DPartMetadata> = {
  mw_cavity_chassis: {
    id: 'mw_cavity_chassis',
    nameAr: 'التجويف المعدني المحصّن وهيكل الماغنيترون',
    nameEn: 'Shielded Cavity & Magnetron/Waveguide Chassis',
    roleAr:
      'يوفر حجرة فولاذية مقاومة للأحماض ومحصّنة ضد تسرب الميكروويف مع وحدة الماغنيترون وموجه الموجات لتوزيع طاقة تسخين متجانسة على الأوعية.',
    roleEn:
      'Forms a PTFE-coated acid-resistant RF-shielded stainless cavity housing the magnetron and waveguide for uniform microwave heating.',
    specsAr: 'قدرة 1800 W • تجويف فولاذي مطلي • أقفال أمان ثلاثية',
    specsEn: '1800 W Dual Magnetron • Coated RF Cavity • Triple Interlocks',
    accentHex: '#1E293B',
    explodeOffset: [0, 0, 0],
  },
  mw_safety_door: {
    id: 'mw_safety_door',
    nameAr: 'باب الأمان المقوّس ونافذة الحجب الشبكية',
    nameEn: 'Interlocked Curved Safety Door & RF Mesh Window',
    roleAr:
      'يسمح بمراقبة الأوعية أثناء الهضم مع شبكة معدنية دائرية تمنع نفاذ إشعاع الميكروويف ومزلاج محصّن يفرّغ الطاقة فوراً عند الفتح.',
    roleEn:
      'Enables visual cavity inspection through a circular RF-attenuating mesh screen with safety interlocks that cut power instantly when opened.',
    specsAr: 'باب مقوّس محصّن • نافذة شبكية دائرية • قفل كهربائي-ميكانيكي',
    specsEn: 'Curved Shielded Door • Circular RF Mesh • Safety Interlock',
    accentHex: '#0D9488',
    explodeOffset: [0, 0.04, 0.62],
  },
  mw_carousel_rotor: {
    id: 'mw_carousel_rotor',
    nameAr: 'القرص الدوار لحمل الأوعية',
    nameEn: 'Rotating Multi-Vessel Carousel Rotor',
    roleAr:
      'يدير أوعية الهضم حول محور التجويف بسرعة منتظمة لضمان تعرض كل عينة لنفس المجال الحراري والكهرومغناطيسي أثناء الدورة.',
    roleEn:
      'Continuously rotates the digestion vessel ring inside the cavity so every sample receives identical microwave energy exposure.',
    specsAr: 'دوار 10 مواقع • محرك دوران مستمر • مادة مقاومة للأحماض',
    specsEn: '10-Position Carousel • Uniform Field Rotation • Acid-Proof',
    accentHex: '#64748B',
    explodeOffset: [0, 0.34, 0.44],
  },
  mw_ptfe_vessels: {
    id: 'mw_ptfe_vessels',
    nameAr: 'أوعية الهضم المغلقة من PTFE وأكمام الضغط',
    nameEn: 'High-Pressure PTFE/TFM Vessels & Safety Frames',
    roleAr:
      'تحتوي على العينات والأحماض القوية (مثل HNO₃) تحت ضغط وحرارة مرتفعة داخل بطانات PTFE محاطة بأكمام حماية وتنفيس آلي.',
    roleEn:
      'Contain samples and concentrated acids inside TFM/PTFE liners encased by high-strength composite pressure sleeves with relief caps.',
    specsAr: '10 أوعية PTFE/TFM • حتى 260 °C / 60 bar • أكمام عنبرية',
    specsEn: '10 PTFE/TFM Vessels • Up to 260 °C / 60 bar • Safety Sleeves',
    accentHex: '#F59E0B',
    explodeOffset: [0, 0.72, 0.34],
  },
  mw_ir_sensor_dome: {
    id: 'mw_ir_sensor_dome',
    nameAr: 'قبة حساس الحرارة والضغط غير التلامسي',
    nameEn: 'Non-Contact IR Temp & Pressure Sensor Dome',
    roleAr:
      'تراقب حرارة كل وعاء أثناء دورانه عبر مستشعر أشعة تحت حمراء غير تلامسي وتتحكم آلياً في طاقة الميكروويف لمنع فرط الضغط.',
    roleEn:
      'Tracks vessel surface temperature and pressure wirelessly via top-mounted IR optics to regulate microwave power in real time.',
    specsAr: 'حساس IR غير تلامسي • مراقبة جميع الأوعية • تنظيم PID',
    specsEn: 'Non-Contact IR Sensor • All-Vessel Scan • Real-Time Control',
    accentHex: '#0284C7',
    explodeOffset: [-0.50, 0.44, 0.14],
  },
  mw_exhaust_touchscreen: {
    id: 'mw_exhaust_touchscreen',
    nameAr: 'وحدة العادم الخلفي وشاشة اللمس الجانبية',
    nameEn: 'Exhaust Duct & Side Touchscreen Control',
    roleAr:
      'يسحب العادم أبخرة الأحماض نحو غطاء السحب المخبري بينما تتيح شاشة اللمس برمجة منحنيات الحرارة والضغط ومتابعة حالة الدورة.',
    roleEn:
      'Vents acid vapors safely toward the fume hood scrubber while the side touchscreen programs ramps, holds, and live pressure telemetry.',
    specsAr: 'عادم 100 مم مضاد للتآكل • شاشة لمس 210 °C / 40 bar',
    specsEn: 'Acid-Resistant Exhaust • Touchscreen Ramp/Hold Control',
    accentHex: '#14B8A6',
    explodeOffset: [0.54, 0.28, 0.18],
  },
};

export const cameraPreset: Instrument3DCameraPreset = {
  viewDirection: [1.95, 1.15, 2.9],
  fovDeg: 36,
  targetHeightFill: 0.66,
  usableHeightMarginFactor: 0.94,
  targetWidthFill: 0.86,
};

function createMicrowaveScreenTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 320;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#07131e';
    ctx.fillRect(0, 0, 256, 320);
    ctx.strokeStyle = '#14b8a6';
    ctx.lineWidth = 5;
    ctx.strokeRect(6, 6, 244, 308);
    ctx.fillStyle = '#14b8a6';
    ctx.fillRect(14, 14, 228, 38);
    ctx.fillStyle = '#f8fafc';
    ctx.font = 'bold 18px ui-monospace, monospace';
    ctx.fillText('MW DIGESTER', 26, 40);

    ctx.fillStyle = '#fbbf24';
    ctx.font = 'bold 44px ui-monospace, monospace';
    ctx.fillText('210°C', 28, 114);
    ctx.fillStyle = '#38bdf8';
    ctx.font = 'bold 34px ui-monospace, monospace';
    ctx.fillText('40 bar', 28, 168);

    // Mini ramp curve
    ctx.beginPath();
    ctx.strokeStyle = '#f59e0b';
    ctx.lineWidth = 4;
    ctx.moveTo(26, 250);
    ctx.lineTo(100, 196);
    ctx.lineTo(190, 196);
    ctx.lineTo(230, 244);
    ctx.stroke();

    ctx.fillStyle = '#cbd5e1';
    ctx.font = '600 16px ui-monospace, monospace';
    ctx.fillText('1800W • 10 VESSELS', 24, 288);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  return tex;
}

function createRfMeshTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.clearRect(0, 0, 256, 256);
    ctx.fillStyle = 'rgba(15, 23, 42, 0.34)';
    ctx.fillRect(0, 0, 256, 256);
    ctx.strokeStyle = 'rgba(203, 213, 225, 0.55)';
    ctx.lineWidth = 2;
    for (let i = 0; i <= 256; i += 16) {
      ctx.beginPath();
      ctx.moveTo(i, 0);
      ctx.lineTo(i, 256);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, i);
      ctx.lineTo(256, i);
      ctx.stroke();
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

export function build(): Instrument3DAssembly {
  const root = new THREE.Group();
  root.name = 'generic_microwave_digester_procedural';
  const handles: Instrument3DPartHandle[] = [];

  const bodyMat = new THREE.MeshStandardMaterial({ color: 0xe6edf4, roughness: 0.36, metalness: 0.14 });
  const navyMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.44, metalness: 0.3 });
  const cavityMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.62, metalness: 0.45 });
  const slateMat = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.46, metalness: 0.36 });
  const steelMat = new THREE.MeshStandardMaterial({ color: 0xd4dde8, roughness: 0.2, metalness: 0.88 });
  const tealMat = new THREE.MeshStandardMaterial({ color: 0x0d9488, roughness: 0.3, metalness: 0.24 });
  const amberMat = new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.34, metalness: 0.22 });
  const ptfeMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.36, metalness: 0.05 });
  const rubberMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.92 });

  // 1. SHIELDED CAVITY & MAGNETRON CHASSIS (FIXED)
  const chassis = new THREE.Group();
  const footH = 0.04;
  const footGeo = new THREE.CylinderGeometry(0.06, 0.068, footH, 12);
  [
    [-0.58, -0.38],
    [0.58, -0.38],
    [-0.58, 0.38],
    [0.58, 0.38],
  ].forEach(([fx, fz]) => {
    const f = new THREE.Mesh(footGeo, rubberMat);
    f.position.set(fx, footH / 2, fz);
    chassis.add(f);
  });

  // Back wall, floor, roof, side walls forming open front cavity
  const backWall = new THREE.Mesh(new THREE.BoxGeometry(1.36, 0.94, 0.14), bodyMat);
  backWall.position.set(-0.02, footH + 0.47, -0.38);
  const floorSlab = new THREE.Mesh(new THREE.BoxGeometry(1.36, 0.12, 0.90), bodyMat);
  floorSlab.position.set(-0.02, footH + 0.06, 0.0);
  const roofSlab = new THREE.Mesh(new THREE.BoxGeometry(1.36, 0.12, 0.90), bodyMat);
  roofSlab.position.set(-0.02, footH + 0.88, 0.0);
  const leftWall = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.82, 0.88), bodyMat);
  leftWall.position.set(-0.63, footH + 0.47, -0.01);
  // Right magnetron/waveguide bay
  const rightBay = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.94, 0.90), navyMat);
  rightBay.position.set(0.56, footH + 0.47, 0.0);

  // Dark inner cavity liner panels
  const innerBack = new THREE.Mesh(new THREE.BoxGeometry(0.96, 0.70, 0.02), cavityMat);
  innerBack.position.set(-0.08, footH + 0.47, -0.30);
  const innerFloor = new THREE.Mesh(new THREE.BoxGeometry(0.96, 0.02, 0.70), slateMat);
  innerFloor.position.set(-0.08, footH + 0.13, 0.04);

  // Amber/teal safety collar around front opening
  const trimTop = new THREE.Mesh(new THREE.BoxGeometry(1.42, 0.036, 0.94), tealMat);
  trimTop.position.set(0.0, footH + 0.945, 0.0);
  const amberBand = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.76, 0.92), amberMat);
  amberBand.position.set(-0.70, footH + 0.47, 0.0);

  // Turntable spindle hub on cavity floor
  const spindle = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.10, 0.05, 16), steelMat);
  spindle.position.set(-0.08, footH + 0.16, 0.04);

  chassis.add(backWall, floorSlab, roofSlab, leftWall, rightBay, innerBack, innerFloor, trimTop, amberBand, spindle);
  registerInstrumentPart(root, chassis, partsMeta.mw_cavity_chassis, handles);

  // 2. CURVED INTERLOCKED SAFETY DOOR & RF MESH WINDOW (+Z)
  const doorGroup = new THREE.Group();
  const doorFrame = new THREE.Mesh(new THREE.BoxGeometry(1.06, 0.80, 0.08), navyMat);
  doorFrame.position.set(-0.08, footH + 0.47, 0.45);
  // Curved subtle outer bow panel
  const doorTrim = new THREE.Mesh(new THREE.BoxGeometry(1.08, 0.04, 0.10), tealMat);
  doorTrim.position.set(-0.08, footH + 0.86, 0.46);
  // Circular RF mesh viewport window
  const windowRing = new THREE.Mesh(new THREE.TorusGeometry(0.24, 0.028, 10, 28), steelMat);
  windowRing.position.set(-0.08, footH + 0.47, 0.498);
  const windowMesh = new THREE.Mesh(
    new THREE.CircleGeometry(0.23, 24),
    new THREE.MeshBasicMaterial({
      map: createRfMeshTexture(),
      transparent: true,
      opacity: 0.82,
      side: THREE.DoubleSide,
    })
  );
  windowMesh.position.set(-0.08, footH + 0.47, 0.495);
  // Heavy interlock handle bar
  const handleBar = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.42, 12), amberMat);
  handleBar.position.set(0.32, footH + 0.47, 0.54);
  doorGroup.add(doorFrame, doorTrim, windowRing, windowMesh, handleBar);
  registerInstrumentPart(root, doorGroup, partsMeta.mw_safety_door, handles);

  // 3. ROTATING MULTI-VESSEL CAROUSEL ROTOR (+Y, +Z)
  const rotorGroup = new THREE.Group();
  const cx = -0.08;
  const cz = 0.04;
  const plateY = footH + 0.21;
  const plate = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.37, 0.036, 26), slateMat);
  plate.position.set(cx, plateY, cz);
  const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.095, 0.12, 16), steelMat);
  hub.position.set(cx, plateY + 0.07, cz);
  const rim = new THREE.Mesh(new THREE.TorusGeometry(0.36, 0.012, 8, 28), tealMat);
  rim.rotation.x = Math.PI / 2;
  rim.position.set(cx, plateY + 0.018, cz);
  rotorGroup.add(plate, hub, rim);
  registerInstrumentPart(root, rotorGroup, partsMeta.mw_carousel_rotor, handles);

  // 4. 10 HIGH-PRESSURE PTFE/TFM VESSELS & SAFETY SLEEVES (+Y crown)
  const vesselsGroup = new THREE.Group();
  const sleeveGeo = new THREE.CylinderGeometry(0.048, 0.05, 0.28, 12);
  const linerGeo = new THREE.CylinderGeometry(0.038, 0.038, 0.32, 12);
  const capGeo = new THREE.CylinderGeometry(0.052, 0.052, 0.048, 12);
  for (let i = 0; i < 10; i++) {
    const a = (i * Math.PI * 2) / 10;
    const vx = cx + Math.cos(a) * 0.255;
    const vz = cz + Math.sin(a) * 0.255;
    const sleeve = new THREE.Mesh(sleeveGeo, i % 2 === 0 ? amberMat : slateMat);
    sleeve.position.set(vx, plateY + 0.16, vz);
    const liner = new THREE.Mesh(linerGeo, ptfeMat);
    liner.position.set(vx, plateY + 0.17, vz);
    const vCap = new THREE.Mesh(capGeo, navyMat);
    vCap.position.set(vx, plateY + 0.33, vz);
    vesselsGroup.add(sleeve, liner, vCap);
  }
  registerInstrumentPart(root, vesselsGroup, partsMeta.mw_ptfe_vessels, handles);

  // 5. NON-CONTACT IR TEMP & PRESSURE SENSOR DOME (-X, +Y)
  const domeGroup = new THREE.Group();
  const domeBase = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.16, 0.09, 20), navyMat);
  domeBase.position.set(-0.24, footH + 1.0, -0.02);
  const domeCap = new THREE.Mesh(new THREE.SphereGeometry(0.125, 18, 12, 0, Math.PI * 2, 0, Math.PI / 2), slateMat);
  domeCap.position.set(-0.24, footH + 1.04, -0.02);
  const sensorRing = new THREE.Mesh(new THREE.TorusGeometry(0.13, 0.012, 8, 20), tealMat);
  sensorRing.rotation.x = Math.PI / 2;
  sensorRing.position.set(-0.24, footH + 1.04, -0.02);
  domeGroup.add(domeBase, domeCap, sensorRing);
  registerInstrumentPart(root, domeGroup, partsMeta.mw_ir_sensor_dome, handles);

  // 6. REAR EXHAUST DUCT & SIDE TOUCHSCREEN CONTROL (+X, +Y)
  const ctrlGroup = new THREE.Group();
  const duct = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.34, 16), steelMat);
  duct.position.set(0.32, footH + 1.12, -0.32);
  const ductFlange = new THREE.Mesh(new THREE.CylinderGeometry(0.115, 0.115, 0.04, 16), navyMat);
  ductFlange.position.set(0.32, footH + 0.96, -0.32);

  // Touchscreen bezel mounted prominently on right bay front
  const scrFrame = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.42, 0.05), slateMat);
  scrFrame.position.set(0.56, footH + 0.54, 0.46);
  const scrFace = new THREE.Mesh(
    new THREE.PlaneGeometry(0.23, 0.34),
    new THREE.MeshBasicMaterial({ map: createMicrowaveScreenTexture() })
  );
  scrFace.position.set(0.56, footH + 0.54, 0.488);
  ctrlGroup.add(duct, ductFlange, scrFrame, scrFace);
  registerInstrumentPart(root, ctrlGroup, partsMeta.mw_exhaust_touchscreen, handles);

  root.updateMatrixWorld(true);
  const boundingBox = new THREE.Box3().setFromObject(root);
  const triangleCount = countObjectTriangles(root);

  return { root, parts: handles, source: 'procedural', triangleCount, boundingBox };
}
