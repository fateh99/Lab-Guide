import * as THREE from 'three';
import type {
  Instrument3DAssembly,
  Instrument3DCameraPreset,
  Instrument3DPartHandle,
  Instrument3DPartMetadata,
} from '../../types/instrument3DModel';
import { countObjectTriangles, registerInstrumentPart } from '../instrument3DGlbLoader';

export const partsMeta: Record<string, Instrument3DPartMetadata> = {
  ir_pistol_housing: {
    id: 'ir_pistol_housing',
    nameAr: 'جسم المسدس الرئيسي والمقبض المريح',
    nameEn: 'Ergonomic Pistol Housing & Grip',
    roleAr:
      'يوفر هيكلاً متيناً خفيف الوزن بقبضة مطاطية عازلة للانزلاق تتيح توجيه حساس الأشعة تحت الحمراء بثبات نحو السطح المستهدف دون لمسه.',
    roleEn:
      'Forms a rugged, impact-resistant industrial shell with a rubberized ergonomic grip for steady single-handed non-contact targeting.',
    specsAr: 'هيكل ABS/مطاط صناعي • تصميم مسدس يدوي • مقاومة IP54',
    specsEn: 'Industrial ABS / Overmold Grip • Ergonomic Pistol • IP54',
    accentHex: '#F59E0B',
    explodeOffset: [0, 0, 0],
  },
  ir_fresnel_sensor: {
    id: 'ir_fresnel_sensor',
    nameAr: 'عدسة فرينل الأمامية وحساس الأشعة تحت الحمراء',
    nameEn: 'Fresnel Lens Barrel & IR Thermopile Sensor',
    roleAr:
      'تجمع الإشعاع الحراري الصادر عن السطح داخل نطاق 8–14 µm وتركّزه على حساس الثيرموبيل الذي يحوّله إلى إشارة جهد دقيقة.',
    roleEn:
      'Focuses incoming 8–14 µm infrared thermal radiation onto the gold-capped thermopile detector defining the optical Distance-to-Spot ratio.',
    specsAr: 'نطاق 8–14 µm • نسبة مسافة/بقعة 12:1 • حساس ثيرموبيل',
    specsEn: '8–14 µm Spectral Band • 12:1 D:S Optics • Thermopile Die',
    accentHex: '#0D9488',
    explodeOffset: [0, 0.04, 0.56],
  },
  ir_laser_module: {
    id: 'ir_laser_module',
    nameAr: 'حلقة وحدة الليزر المحوري للتصويب',
    nameEn: 'Coaxial Aiming Laser Diode Module',
    roleAr:
      'تُصدر نقطة/حلقة ليزر حمراء مرئية من الفئة الثانية لتحديد مركز بقعة القياس الحرارية بدقة قبل الضغط على الزناد.',
    roleEn:
      'Projects a low-power Class 2 red aiming beam aligned coaxially with the IR optics to mark the measurement target zone.',
    specsAr: 'ليزر 650 nm فئة 2 • محاذاة محورية • استهلاك < 1 mW',
    specsEn: '650 nm Class 2 Laser • Coaxial Alignment • < 1 mW',
    accentHex: '#EF4444',
    explodeOffset: [0, 0.36, 0.32],
  },
  ir_trigger_battery: {
    id: 'ir_trigger_battery',
    nameAr: 'الزناد وغطاء حجرة البطارية',
    nameEn: 'Trigger Switch & Grip Battery Door',
    roleAr:
      'يفعّل الزناد القياس المستمر أو تجميد القراءة (HOLD) بينما يحمي الغطاء الأمامي بطارية 9V أو بطاريات AA داخل المقبض.',
    roleEn:
      'Actuates live scanning and data-hold capture while the hinged front grip door encloses the replaceable battery compartment.',
    specsAr: 'مفتاح زناد فوري • غطاء بطارية مفصلي • وضع HOLD',
    specsEn: 'Instant Trigger • Hinged Grip Door • Auto-Hold Lock',
    accentHex: '#334155',
    explodeOffset: [0.02, 0.02, 0.44],
  },
  ir_rear_lcd_keypad: {
    id: 'ir_rear_lcd_keypad',
    nameAr: 'الشاشة الخلفية وأزرار ضبط معامل الانبعاثية',
    nameEn: 'Backlit LCD & Emissivity Keypad',
    roleAr:
      'تعرض درجة حرارة السطح المقاسة مع مؤشر معامل الانبعاثية (ε) والقيمة العظمى وتضم أزرار التبديل بين °C/°F والليزر.',
    roleEn:
      'Shows surface temperature, emissivity factor (ε), and MAX readout above tactile controls for °C/°F, backlight, and laser toggle.',
    specsAr: 'انبعاثية قابلة للضبط 0.10–1.00 • إضاءة خلفية • قراءة MAX',
    specsEn: 'Adjustable ε 0.10–1.00 • Backlit LCD • MAX/HOLD Keys',
    accentHex: '#0284C7',
    explodeOffset: [-0.24, 0.34, -0.44],
  },
};

export const cameraPreset: Instrument3DCameraPreset = {
  viewDirection: [2.75, 1.05, 1.65],
  fovDeg: 36,
  targetHeightFill: 0.66,
  usableHeightMarginFactor: 0.94,
  targetWidthFill: 0.86,
};

function createIrScreenTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 320;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#071a26';
    ctx.fillRect(0, 0, 512, 320);
    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 6;
    ctx.strokeRect(8, 8, 496, 304);

    ctx.fillStyle = '#f59e0b';
    ctx.font = 'bold 26px ui-monospace, monospace';
    ctx.fillText('SCAN • LASER ON', 32, 54);
    ctx.fillStyle = '#94a3b8';
    ctx.font = 'bold 24px ui-monospace, monospace';
    ctx.fillText('ε=0.95', 376, 54);

    ctx.fillStyle = '#f8fafc';
    ctx.font = 'bold 104px ui-monospace, monospace';
    ctx.fillText('36.7', 38, 192);
    ctx.fillStyle = '#38bdf8';
    ctx.font = 'bold 52px ui-monospace, monospace';
    ctx.fillText('°C', 372, 184);

    ctx.fillStyle = '#cbd5e1';
    ctx.font = 'bold 26px ui-monospace, monospace';
    ctx.fillText('MAX 38.1 °C   D:S 12:1', 32, 274);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  return tex;
}

export function build(): Instrument3DAssembly {
  const root = new THREE.Group();
  root.name = 'generic_ir_thermometer_procedural';
  const handles: Instrument3DPartHandle[] = [];

  const amberMat = new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.34, metalness: 0.14 });
  const amberDarkMat = new THREE.MeshStandardMaterial({ color: 0xd97706, roughness: 0.38, metalness: 0.18 });
  const gripMat = new THREE.MeshStandardMaterial({ color: 0x1f2937, roughness: 0.86, metalness: 0.08 });
  const rubberMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.94 });
  const navyMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.44, metalness: 0.28 });
  const steelMat = new THREE.MeshStandardMaterial({ color: 0xd4dde8, roughness: 0.2, metalness: 0.88 });
  const goldMat = new THREE.MeshStandardMaterial({ color: 0xeab308, roughness: 0.24, metalness: 0.84 });
  const tealMat = new THREE.MeshStandardMaterial({ color: 0x0d9488, roughness: 0.3, metalness: 0.22 });
  const laserEmissiveMat = new THREE.MeshStandardMaterial({
    color: 0xf87171,
    emissive: 0xef4444,
    emissiveIntensity: 0.65,
    roughness: 0.2,
  });

  // 1. ERGONOMIC PISTOL HOUSING & GRIP (FIXED)
  const bodyGroup = new THREE.Group();

  // Rubberized heel pad seated strictly on y = 0
  const heelPad = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.045, 0.34), rubberMat);
  heelPad.position.set(0, 0.0225, -0.22);

  // Angled ergonomic pistol grip rising forward into upper barrel neck
  const gripCore = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.78, 0.28), gripMat);
  gripCore.position.set(0, 0.40, -0.14);
  gripCore.rotation.x = 0.24;

  // Molded amber side grip contour accents
  [-0.145, 0.145].forEach((gx) => {
    const strip = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.60, 0.14), amberDarkMat);
    strip.position.set(gx, 0.40, -0.16);
    strip.rotation.x = 0.24;
    bodyGroup.add(strip);
  });

  // Upper main barrel shell (industrial amber-yellow)
  const barrelBody = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.34, 0.84), amberMat);
  barrelBody.position.set(0, 0.86, 0.02);

  // Top rounded crown over barrel
  const barrelCrown = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, 0.84, 18), amberMat);
  barrelCrown.rotation.x = Math.PI / 2;
  barrelCrown.position.set(0, 0.98, 0.02);

  // Side recessed grip ribs & dark front bumper bezel
  const frontBezel = new THREE.Mesh(new THREE.CylinderGeometry(0.165, 0.17, 0.09, 20), navyMat);
  frontBezel.rotation.x = Math.PI / 2;
  frontBezel.position.set(0, 0.89, 0.43);

  const sideBandL = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.10, 0.60), navyMat);
  sideBandL.position.set(-0.185, 0.87, 0.06);
  const sideBandR = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.10, 0.60), navyMat);
  sideBandR.position.set(0.185, 0.87, 0.06);

  bodyGroup.add(heelPad, gripCore, barrelBody, barrelCrown, frontBezel, sideBandL, sideBandR);
  registerInstrumentPart(root, bodyGroup, partsMeta.ir_pistol_housing, handles);

  // 2. FRONT FRESNEL LENS BARREL & IR THERMOPILE SENSOR (+Z)
  const lensGroup = new THREE.Group();
  const lensBarrel = new THREE.Mesh(new THREE.CylinderGeometry(0.125, 0.135, 0.18, 20), steelMat);
  lensBarrel.rotation.x = Math.PI / 2;
  lensBarrel.position.set(0, 0.86, 0.42);
  // Concentric Fresnel optic plate
  const fresnelDisk = new THREE.Mesh(
    new THREE.CylinderGeometry(0.106, 0.106, 0.024, 20),
    new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.65,
      roughness: 0.1,
    })
  );
  fresnelDisk.rotation.x = Math.PI / 2;
  fresnelDisk.position.set(0, 0.86, 0.505);
  const fresnelRing = new THREE.Mesh(new THREE.TorusGeometry(0.072, 0.008, 6, 18), tealMat);
  fresnelRing.position.set(0, 0.86, 0.518);
  // Internal gold-capped thermopile sensor can behind lens
  const thermopile = new THREE.Mesh(new THREE.CylinderGeometry(0.056, 0.056, 0.06, 14), goldMat);
  thermopile.rotation.x = Math.PI / 2;
  thermopile.position.set(0, 0.86, 0.34);
  lensGroup.add(lensBarrel, fresnelDisk, fresnelRing, thermopile);
  registerInstrumentPart(root, lensGroup, partsMeta.ir_fresnel_sensor, handles);

  // 3. COAXIAL AIMING LASER DIODE MODULE (+Y, +Z) — small emissive ring, NO Bloom
  const laserGroup = new THREE.Group();
  const diodeTube = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.038, 0.16, 14), steelMat);
  diodeTube.rotation.x = Math.PI / 2;
  diodeTube.position.set(0, 1.03, 0.40);
  const laserRing = new THREE.Mesh(new THREE.TorusGeometry(0.032, 0.008, 8, 18), laserEmissiveMat);
  laserRing.position.set(0, 1.03, 0.482);
  const laserDot = new THREE.Mesh(new THREE.SphereGeometry(0.016, 10, 10), laserEmissiveMat);
  laserDot.position.set(0, 1.03, 0.482);
  laserGroup.add(diodeTube, laserRing, laserDot);
  registerInstrumentPart(root, laserGroup, partsMeta.ir_laser_module, handles);

  // 4. TRIGGER SWITCH & GRIP BATTERY DOOR (+Z, staying well above y = 0)
  const trigGroup = new THREE.Group();
  const trigger = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.18, 0.12), amberDarkMat);
  trigger.position.set(0, 0.62, 0.055);
  trigger.rotation.x = -0.32;
  const triggerGuard = new THREE.Mesh(new THREE.BoxGeometry(0.13, 0.03, 0.16), navyMat);
  triggerGuard.position.set(0, 0.52, 0.04);

  const batteryDoor = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.36, 0.042), rubberMat);
  batteryDoor.position.set(0, 0.28, -0.02);
  batteryDoor.rotation.x = 0.24;
  const latchTab = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.04, 0.024), amberMat);
  latchTab.position.set(0, 0.40, 0.01);
  trigGroup.add(trigger, triggerGuard, batteryDoor, latchTab);
  registerInstrumentPart(root, trigGroup, partsMeta.ir_trigger_battery, handles);

  // 5. REAR BACKLIT LCD & EMISSIVITY KEYPAD (+Y, -X, -Z) angled upward for readability
  const lcdPivot = new THREE.Group();
  lcdPivot.position.set(0, 0.88, -0.40);
  lcdPivot.rotation.x = -0.38;

  const lcdShell = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.34, 0.06), navyMat);
  const lcdScreen = new THREE.Mesh(
    new THREE.PlaneGeometry(0.30, 0.19),
    new THREE.MeshBasicMaterial({ map: createIrScreenTexture() })
  );
  lcdScreen.rotation.y = Math.PI;
  lcdScreen.position.set(0, 0.05, -0.033);

  // 3 small emissivity/mode buttons under rear LCD
  [0xef4444, 0x0d9488, 0x38bdf8].forEach((col, i) => {
    const btn = new THREE.Mesh(
      new THREE.CylinderGeometry(0.028, 0.028, 0.024, 12),
      new THREE.MeshStandardMaterial({ color: col, roughness: 0.35 })
    );
    btn.rotation.x = Math.PI / 2;
    btn.position.set(-0.095 + i * 0.095, -0.10, -0.036);
    lcdPivot.add(btn);
  });

  lcdPivot.add(lcdShell, lcdScreen);
  registerInstrumentPart(root, lcdPivot, partsMeta.ir_rear_lcd_keypad, handles);

  // Ensure exact y = 0 grounding
  root.updateMatrixWorld(true);
  const preBox = new THREE.Box3().setFromObject(root);
  if (Math.abs(preBox.min.y) > 0.0001) {
    root.children.forEach((child) => {
      child.position.y -= preBox.min.y;
    });
    handles.forEach((h) => h.restPosition.copy(h.object.position));
  }

  root.updateMatrixWorld(true);
  const boundingBox = new THREE.Box3().setFromObject(root);
  const triangleCount = countObjectTriangles(root);

  return { root, parts: handles, source: 'procedural', triangleCount, boundingBox };
}
