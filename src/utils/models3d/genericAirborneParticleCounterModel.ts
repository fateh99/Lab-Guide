import * as THREE from 'three';
import type {
  Instrument3DAssembly,
  Instrument3DCameraPreset,
  Instrument3DPartHandle,
  Instrument3DPartMetadata,
} from '../../types/instrument3DModel';
import { countObjectTriangles, registerInstrumentPart } from '../instrument3DGlbLoader';

export const partsMeta: Record<string, Instrument3DPartMetadata> = {
  apc_enclosure_handle: {
    id: 'apc_enclosure_handle',
    nameAr: 'الهيكل المحكم من الفولاذ المقاوم للصدأ ومقبض الحمل',
    nameEn: 'Stainless Enclosure & Carry Handle',
    roleAr:
      'هيكل نظيف ومصقول من الفولاذ غير القابل للصدأ مقاوم للمطهرات (VHP/IPA) ومزوّد بمقبض حمل علوي لنقله بين نقاط مراقبة Grade A/B.',
    roleEn:
      'Sanitizable stainless steel and cleanroom-white enclosure resistant to VHP/IPA wipe-downs, topped with an ergonomic carry handle.',
    specsAr: 'هيكل مقاوم لـ VHP • غرف نظيفة Grade A • مقبض علوي',
    specsEn: 'VHP-Resistant Steel • Cleanroom Grade A • Carry Handle',
    accentHex: '#1E293B',
    explodeOffset: [0, 0, 0],
  },
  apc_isokinetic_probe: {
    id: 'apc_isokinetic_probe',
    nameAr: 'المسبار الإيزوكينتيك وخرطوم السحب العلوي',
    nameEn: 'Isokinetic Sampling Probe & Inlet Barb',
    roleAr:
      'مسبار سحب قمعي الشكل (Isokinetic Probe) يضمن دخول الجسيمات الهوائية بسرعة متطابقة مع التدفق الصفائحي دون تشويه العينة.',
    roleEn:
      'Flared stainless isokinetic sampling probe mounted to the top inlet barb ensuring representative particle capture in laminar airflow.',
    specsAr: 'سحب إيزوكينتيك • أنبوب فولاذي مصقول • ISO 14644-1',
    specsEn: 'Isokinetic Inlet Probe • 316L Polished • ISO 14644-1',
    accentHex: '#0D9488',
    explodeOffset: [0, 0.22, 0],
  },
  apc_laser_cavity: {
    id: 'apc_laser_cavity',
    nameAr: 'حجرة الاستشعار الليزرية وكاشف تشتت الضوء',
    nameEn: 'Laser Diode Optical Cavity & Photodetector',
    roleAr:
      'غرفة استشعار ليزرية داخلية ترصد شدة الضوء المشتت من كل جسيم هوائي مارّ لتصنيفه فورياً ضمن قنوات 0.5 µm و5.0 µm.',
    roleEn:
      'Internal laser diode optical chamber measuring forward-scattered light pulses to size airborne particles into 0.5 µm and 5.0 µm bins.',
    specsAr: 'ليزر طويل العمر • تصنيف 6 قنوات • دقة ISO 21501-4',
    specsEn: 'Laser Diode Cavity • 6 Size Bins • ISO 21501-4',
    accentHex: '#EF4444',
    explodeOffset: [-0.20, 0.12, 0],
  },
  apc_pump_hepa: {
    id: 'apc_pump_hepa',
    nameAr: 'المضخة الداخلية ومرشح العادم HEPA',
    nameEn: '28.3 L/min Vacuum Pump & HEPA Exhaust',
    roleAr:
      'مضخة تفريغ داخلية تضبط معدل سحب قياسي 28.3 L/min (1 CFM) مع مرشح HEPA للعـادم لمنع تلوث الغرفة النظيفة.',
    roleEn:
      'Regulated 28.3 L/min (1 CFM) internal vacuum pump exhausting through an integrated HEPA filter so cleanroom air stays uncontaminated.',
    specsAr: 'معدل 28.3 L/min (1 CFM) • فلتر عادم HEPA داخلي',
    specsEn: '28.3 L/min Flow • Regulated Pump • HEPA Exhaust',
    accentHex: '#06B6D4',
    explodeOffset: [0.20, 0.12, 0],
  },
  apc_touchscreen_printer: {
    id: 'apc_touchscreen_printer',
    nameAr: 'شاشة اللمس الأمامية ومنفذ الطابعة الحرارية',
    nameEn: 'Front Touchscreen & Mini Thermal Printer',
    roleAr:
      'شاشة لمس أمامية مائلة تعرض عداد الجسيمات عند 0.5 µm و5.0 µm وتصنيف Grade A، مع طابعة حرارية جانبية لإخراج الشريط الفوري.',
    roleEn:
      'Angled front touchscreen reporting live 0.5 µm / 5.0 µm counts and Grade A status alongside a side thermal tape printer.',
    specsAr: '0.5 / 5.0 µm • EU Annex 1 Grade A • طابعة حرارية',
    specsEn: '0.5 / 5.0 µm • Grade A • Mini Thermal Printer',
    accentHex: '#0284C7',
    explodeOffset: [0, 0.04, 0.22],
  },
};

export const cameraPreset: Instrument3DCameraPreset = {
  viewDirection: [1.80, 0.88, 3.08],
  fovDeg: 36,
  targetHeightFill: 0.66,
  usableHeightMarginFactor: 0.94,
  targetWidthFill: 0.84,
};

function createApcScreenTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 480;
  canvas.height = 240;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#07131e';
    ctx.fillRect(0, 0, 480, 240);
    ctx.strokeStyle = '#0d9488';
    ctx.lineWidth = 5;
    ctx.strokeRect(8, 8, 464, 224);

    ctx.fillStyle = '#0d9488';
    ctx.fillRect(18, 18, 444, 34);
    ctx.fillStyle = '#f8fafc';
    ctx.font = 'bold 16px ui-monospace, monospace';
    ctx.fillText('AIRBORNE PARTICLE  •  GRADE A', 28, 41);

    ctx.fillStyle = '#38bdf8';
    ctx.font = 'bold 40px ui-monospace, monospace';
    ctx.fillText('0.5 µm:    42', 26, 108);

    ctx.fillStyle = '#fbbf24';
    ctx.font = 'bold 40px ui-monospace, monospace';
    ctx.fillText('5.0 µm:     0', 26, 160);

    ctx.fillStyle = '#1e293b';
    ctx.fillRect(26, 178, 428, 38);
    ctx.fillStyle = '#34d399';
    ctx.font = 'bold 19px ui-monospace, monospace';
    ctx.fillText('● PASS  •  28.3 L/min  •  ISO 14644', 38, 204);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  return tex;
}

export function build(): Instrument3DAssembly {
  const root = new THREE.Group();
  root.name = 'generic_airborne_particle_counter_procedural';
  const handles: Instrument3DPartHandle[] = [];

  const steelMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.16, metalness: 0.90 });
  const bodyWhite = new THREE.MeshStandardMaterial({ color: 0xecf1f7, roughness: 0.28, metalness: 0.22 });
  const navyMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.42, metalness: 0.34 });
  const slateMat = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.46, metalness: 0.40 });
  const tealMat = new THREE.MeshStandardMaterial({ color: 0x0d9488, roughness: 0.28, metalness: 0.22 });
  const cyanMat = new THREE.MeshStandardMaterial({ color: 0x06b6d4, roughness: 0.26, metalness: 0.22 });
  const hepaMat = new THREE.MeshStandardMaterial({ color: 0xf1f5f9, roughness: 0.72, metalness: 0.04 });
  const rubberMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.90 });
  const laserMat = new THREE.MeshStandardMaterial({
    color: 0xef4444,
    emissive: 0xdc2626,
    emissiveIntensity: 0.78,
    roughness: 0.25,
  });

  const footH = 0.036;

  // 1. STAINLESS ENCLOSURE & CARRY HANDLE (FIXED)
  const baseGroup = new THREE.Group();
  [
    [-0.22, -0.18],
    [0.22, -0.18],
    [-0.22, 0.18],
    [0.22, 0.18],
  ].forEach(([fx, fz]) => {
    const f = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.040, footH, 14), rubberMat);
    f.position.set(fx, footH / 2, fz);
    baseGroup.add(f);
  });

  const lowerSkirt = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.11, 0.46), navyMat);
  lowerSkirt.position.set(0, footH + 0.055, 0);
  const body = new THREE.Mesh(new THREE.BoxGeometry(0.54, 0.36, 0.44), steelMat);
  body.position.set(0, footH + 0.29, 0);
  const topCrown = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.044, 0.45), bodyWhite);
  topCrown.position.set(0, footH + 0.485, 0);
  const tealBelt = new THREE.Mesh(new THREE.BoxGeometry(0.566, 0.022, 0.466), tealMat);
  tealBelt.position.set(0, footH + 0.112, 0);

  // Ergonomic top carry handle
  const handleBar = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.028, 0.038), navyMat);
  handleBar.position.set(0, footH + 0.565, -0.11);
  [-0.12, 0.12].forEach((hx) => {
    const post = new THREE.Mesh(new THREE.BoxGeometry(0.028, 0.065, 0.038), slateMat);
    post.position.set(hx, footH + 0.53, -0.11);
    baseGroup.add(post);
  });

  baseGroup.add(lowerSkirt, body, topCrown, tealBelt, handleBar);
  registerInstrumentPart(root, baseGroup, partsMeta.apc_enclosure_handle, handles);

  // 2. ISOKINETIC SAMPLING PROBE & INLET BARB (+Y)
  const probeGroup = new THREE.Group();
  const topY = footH + 0.505;
  const inletBarb = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.034, 0.056, 16), slateMat);
  inletBarb.position.set(0, topY + 0.028, 0.08);
  const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.020, 0.19, 14), steelMat);
  neck.position.set(0, topY + 0.145, 0.08);
  // Signature flared conical isokinetic probe funnel
  const funnel = new THREE.Mesh(new THREE.CylinderGeometry(0.072, 0.018, 0.11, 22), steelMat);
  funnel.position.set(0, topY + 0.285, 0.08);
  const rim = new THREE.Mesh(new THREE.TorusGeometry(0.072, 0.006, 8, 22), tealMat);
  rim.rotation.x = Math.PI / 2;
  rim.position.set(0, topY + 0.34, 0.08);
  probeGroup.add(inletBarb, neck, funnel, rim);
  registerInstrumentPart(root, probeGroup, partsMeta.apc_isokinetic_probe, handles);

  // 3. LASER DIODE OPTICAL CAVITY & PHOTODETECTOR (-X, +Y)
  const laserGroup = new THREE.Group();
  const optBox = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.16, 0.20), navyMat);
  optBox.position.set(-0.14, footH + 0.31, -0.02);
  const diode = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.048, 12), laserMat);
  diode.rotation.z = Math.PI / 2;
  diode.position.set(-0.24, footH + 0.31, -0.02);
  laserGroup.add(optBox, diode);
  registerInstrumentPart(root, laserGroup, partsMeta.apc_laser_cavity, handles);

  // 4. 28.3 L/min VACUUM PUMP & HEPA EXHAUST (+X, +Y)
  const pumpGroup = new THREE.Group();
  const pumpDrum = new THREE.Mesh(new THREE.CylinderGeometry(0.064, 0.064, 0.18, 16), slateMat);
  pumpDrum.rotation.x = Math.PI / 2;
  pumpDrum.position.set(0.13, footH + 0.26, -0.04);
  const hepaEx = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.12, 0.18), hepaMat);
  hepaEx.position.set(0.24, footH + 0.26, -0.04);
  const hepaGrille = new THREE.Mesh(new THREE.BoxGeometry(0.016, 0.124, 0.184), tealMat);
  hepaGrille.position.set(0.296, footH + 0.26, -0.04);
  pumpGroup.add(pumpDrum, hepaEx, hepaGrille);
  registerInstrumentPart(root, pumpGroup, partsMeta.apc_pump_hepa, handles);

  // 5. FRONT TOUCHSCREEN & MINI THERMAL PRINTER (+Z)
  const uiGroup = new THREE.Group();
  const scrPivot = new THREE.Group();
  scrPivot.position.set(0, footH + 0.30, 0.238);
  scrPivot.rotation.x = -0.22;
  const bezel = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.22, 0.028), navyMat);
  const trim = new THREE.Mesh(new THREE.BoxGeometry(0.428, 0.014, 0.034), cyanMat);
  trim.position.set(0, -0.11, 0);
  const lcd = new THREE.Mesh(new THREE.PlaneGeometry(0.37, 0.18), new THREE.MeshBasicMaterial({ map: createApcScreenTexture() }));
  lcd.position.set(0, 0.004, 0.016);
  scrPivot.add(bezel, trim, lcd);

  // Side thermal printer tape slot
  const printerDoor = new THREE.Mesh(new THREE.BoxGeometry(0.032, 0.14, 0.12), navyMat);
  printerDoor.position.set(0.282, footH + 0.38, 0.06);
  const tape = new THREE.Mesh(new THREE.BoxGeometry(0.018, 0.06, 0.075), bodyWhite);
  tape.position.set(0.30, footH + 0.43, 0.06);
  tape.rotation.z = -0.35;

  uiGroup.add(scrPivot, printerDoor, tape);
  registerInstrumentPart(root, uiGroup, partsMeta.apc_touchscreen_printer, handles);

  root.updateMatrixWorld(true);
  const boundingBox = new THREE.Box3().setFromObject(root);
  const triangleCount = countObjectTriangles(root);

  return { root, parts: handles, source: 'procedural', triangleCount, boundingBox };
}
