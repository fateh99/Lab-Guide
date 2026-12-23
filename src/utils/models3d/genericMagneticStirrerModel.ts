import * as THREE from 'three';
import type {
  Instrument3DAssembly,
  Instrument3DCameraPreset,
  Instrument3DPartHandle,
  Instrument3DPartMetadata,
} from '../../types/instrument3DModel';
import { countObjectTriangles, registerInstrumentPart } from '../instrument3DGlbLoader';

export const partsMeta: Record<string, Instrument3DPartMetadata> = {
  ms_base_housing: {
    id: 'ms_base_housing',
    nameAr: 'الهيكل المعدني ومجموعة التحكم والملف المغناطيسي',
    nameEn: 'Main Base Housing, Drive Magnet & Electronics',
    roleAr:
      'هيكل ألمنيوم مصبوب مطلي بطبقة مقاومة للكيماويات يحوي محرك التحريك، المغناطيس الدوّار الداخلي، وإلكترونيات التحكم بدرجة الحرارة والسرعة.',
    roleEn:
      'Chemical-resistant cast-metal base housing the brushless drive motor, internal magnetic dipole rotor, and PID heating electronics.',
    specsAr: 'قاعدة منخفضة معزولة • محرك دوّار صامت • مقبس مسبار خلفي',
    specsEn: 'Low-Profile Cast Base • Quiet Dipole Drive • Rear Probe Port',
    accentHex: '#1E293B',
    explodeOffset: [0, 0, 0],
  },
  ms_ceramic_hotplate: {
    id: 'ms_ceramic_hotplate',
    nameAr: 'صفيحة التسخين السيراميكية وسخان المقاومة',
    nameEn: 'Ceramic Hotplate & Heating Element',
    roleAr:
      'سطح من الزجاج السيراميكي الأبيض اللامع مقاوم للأحماض والصدمات الحرارية ينقل الحرارة بتجانس من سخان المقاومة الحلقي أسفله.',
    roleEn:
      'Chemical-proof glossy white glass-ceramic top plate transferring heat evenly from the embedded circular resistance element underneath.',
    specsAr: 'زجاج سيراميكي أبيض • تسخين حتى 550 °C • توزيع حراري متجانس',
    specsEn: 'Glass-Ceramic Top • Up to 550 °C • Even Thermal Ring',
    accentHex: '#F59E0B',
    explodeOffset: [0, 0.16, 0],
  },
  ms_support_rod: {
    id: 'ms_support_rod',
    nameAr: 'عمود التثبيت الخلفي والمشبك الحامل',
    nameEn: 'Support Rod & Bosshead Clamp',
    roleAr:
      'عمود عمودي من الفولاذ غير القابل للصدأ يُثبَّت في مؤخرة الجهاز ويحمل مشبكاً منزلقاً لتوجيه مستشعر Pt1000 بدقة داخل العينة.',
    roleEn:
      'Threaded stainless steel support rod anchored at the rear socket with an adjustable bosshead clamp for steady probe positioning.',
    specsAr: 'فولاذ مصقول مقاوم للصدأ • مشبك قابل للضبط • ثبات عالٍ',
    specsEn: 'Stainless Support Rod • Adjustable Bosshead • Rigid Grip',
    accentHex: '#64748B',
    explodeOffset: [-0.36, 0.24, -0.06],
  },
  ms_pt1000_probe: {
    id: 'ms_pt1000_probe',
    nameAr: 'مسبار الحرارة المغمور Pt1000 وكابل التوصيل',
    nameEn: 'Immersion Pt1000 Probe & Cable',
    roleAr:
      'مستشعر بلاتيني عالي الدقة يُغمر مباشرة داخل المحلول لتغذية دائرة التحكم PID بحرارة السائل الفعلية وليس حرارة الصفيحة فقط.',
    roleEn:
      'Precision platinum RTD sensor immersed directly in the sample fluid to feed real liquid temperature back into the PID controller.',
    specsAr: 'دقة ±0.5 °C • كابل سيليكون مرن • تغذية راجعة PID',
    specsEn: 'Pt1000 RTD ±0.5 °C • Silicone Lead • Closed-Loop PID',
    accentHex: '#0D9488',
    explodeOffset: [0.34, 0.28, -0.04],
  },
  ms_flask_stirbar: {
    id: 'ms_flask_stirbar',
    nameAr: 'دورق العينة وقضيب التحريك المغناطيسي',
    nameEn: 'Glass Beaker/Flask & PTFE Stir Bar',
    roleAr:
      'دورق إرلنماير زجاجي يحتوي المحلول وقضيب تحريك مغناطيسي مغلّف بمادة PTFE الخاملة يدور بالتقارن المغناطيسي لتكوين دوامة تجانس مستمرة.',
    roleEn:
      'Borosilicate Erlenmeyer flask holding sample solution and an inert PTFE-coated magnetic stir bar spun smoothly by the internal dipole.',
    specsAr: 'زجاج بوروسيليكات • كبسولة PTFE خاملة • خلط بدون تلامس',
    specsEn: 'Borosilicate Flask • Inert PTFE Bar • Contactless Mixing',
    accentHex: '#06B6D4',
    explodeOffset: [0, 0.42, 0.24],
  },
  ms_dual_lcd_knobs: {
    id: 'ms_dual_lcd_knobs',
    nameAr: 'الشاشة الرقمية ومقبضا الحرارة والسرعة',
    nameEn: 'Dual LCD Display & Control Knobs',
    roleAr:
      'لوحة أمامية مائلة تعرض درجة الحرارة الفعلية والمضبوطة (°C) وسرعة التحريك (RPM) مع قرصي ضبط دوارين مستقلين لكل معامل.',
    roleEn:
      'Sloped front interface showing live/set °C and RPM on a dual LCD flanked by independent rotary encoders for heat and stir speed.',
    specsAr: 'عرض مزدوج °C / RPM • تنبيه السطح الساخن • قرصان مستقلان',
    specsEn: 'Dual °C / RPM LCD • Hot-Top Alert • Dual Encoders',
    accentHex: '#0284C7',
    explodeOffset: [0, 0.06, 0.42],
  },
};

export const cameraPreset: Instrument3DCameraPreset = {
  viewDirection: [1.80, 1.06, 2.9],
  fovDeg: 36,
  targetHeightFill: 0.65,
  usableHeightMarginFactor: 0.94,
  targetWidthFill: 0.85,
};

function createStirrerLcdTexture(): THREE.CanvasTexture {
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

    ctx.fillStyle = '#f59e0b';
    ctx.fillRect(22, 24, 10, 128);

    ctx.fillStyle = '#94a3b8';
    ctx.font = 'bold 17px ui-monospace, monospace';
    ctx.fillText('TEMP  Pt1000', 48, 46);
    ctx.fillText('STIR  SPEED', 284, 46);

    ctx.fillStyle = '#fbbf24';
    ctx.font = 'bold 54px ui-monospace, monospace';
    ctx.fillText('85.0', 48, 112);
    ctx.font = 'bold 24px ui-monospace, monospace';
    ctx.fillText('°C', 194, 106);

    ctx.fillStyle = '#38bdf8';
    ctx.font = 'bold 54px ui-monospace, monospace';
    ctx.fillText('600', 284, 112);
    ctx.font = 'bold 22px ui-monospace, monospace';
    ctx.fillText('RPM', 402, 106);

    ctx.fillStyle = '#ef4444';
    ctx.font = 'bold 16px ui-monospace, monospace';
    ctx.fillText('● HOT TOP', 48, 150);
    ctx.fillStyle = '#2dd4bf';
    ctx.fillText('● PID LOCK   ● STIR ON', 252, 150);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  return tex;
}

export function build(): Instrument3DAssembly {
  const root = new THREE.Group();
  root.name = 'generic_magnetic_stirrer_procedural';
  const handles: Instrument3DPartHandle[] = [];

  const bodyWhite = new THREE.MeshStandardMaterial({ color: 0xecf2f8, roughness: 0.34, metalness: 0.1 });
  const ceramicWhite = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.12, metalness: 0.06 });
  const navyMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.44, metalness: 0.3 });
  const slateMat = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.46, metalness: 0.36 });
  const steelMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.16, metalness: 0.9 });
  const tealMat = new THREE.MeshStandardMaterial({ color: 0x0d9488, roughness: 0.3, metalness: 0.24 });
  const cyanMat = new THREE.MeshStandardMaterial({ color: 0x06b6d4, roughness: 0.28, metalness: 0.22 });
  const amberMat = new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.32, metalness: 0.22 });
  const heaterGlowMat = new THREE.MeshStandardMaterial({
    color: 0xea580c,
    emissive: 0x9a3412,
    emissiveIntensity: 0.45,
    roughness: 0.42,
    metalness: 0.3,
  });
  const rubberMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.9 });
  const ptfeMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.28, metalness: 0.02 });
  const glassMat = new THREE.MeshStandardMaterial({
    color: 0xdbeafe,
    transparent: true,
    opacity: 0.46,
    roughness: 0.08,
    depthWrite: false,
  });
  const liquidMat = new THREE.MeshStandardMaterial({
    color: 0x38bdf8,
    transparent: true,
    opacity: 0.48,
    roughness: 0.12,
    depthWrite: false,
  });

  const footH = 0.036;
  const plateZ = -0.02;

  // 1. MAIN BASE HOUSING, DRIVE MAGNET & ELECTRONICS (FIXED)
  const baseGroup = new THREE.Group();
  [
    [-0.36, -0.32],
    [0.36, -0.32],
    [-0.36, 0.32],
    [0.36, 0.32],
  ].forEach(([fx, fz]) => {
    const foot = new THREE.Mesh(new THREE.CylinderGeometry(0.044, 0.052, footH, 12), rubberMat);
    foot.position.set(fx, footH / 2, fz);
    baseGroup.add(foot);
  });

  const skirt = new THREE.Mesh(new THREE.BoxGeometry(0.92, 0.07, 0.88), navyMat);
  skirt.position.set(0, footH + 0.035, 0.02);

  const upperBody = new THREE.Mesh(new THREE.BoxGeometry(0.90, 0.14, 0.86), bodyWhite);
  upperBody.position.set(0, footH + 0.14, 0.02);

  const tealTrim = new THREE.Mesh(new THREE.BoxGeometry(0.92, 0.024, 0.88), tealMat);
  tealTrim.position.set(0, footH + 0.195, 0.02);

  // Subtle internal drive magnet rotor visible when ceramic plate lifts
  const driveWell = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, 0.018, 22), slateMat);
  driveWell.position.set(0, footH + 0.214, plateZ);
  const driveBar = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.024, 0.048), cyanMat);
  driveBar.position.set(0, footH + 0.228, plateZ);
  driveBar.rotation.y = 0.4;

  // Rear rod socket & probe jack
  const rodSocket = new THREE.Mesh(new THREE.CylinderGeometry(0.034, 0.038, 0.07, 14), slateMat);
  rodSocket.position.set(-0.34, footH + 0.23, -0.34);
  const probeJack = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.024, 0.032, 12), tealMat);
  probeJack.rotation.x = Math.PI / 2;
  probeJack.position.set(0.28, footH + 0.14, -0.42);

  baseGroup.add(skirt, upperBody, tealTrim, driveWell, driveBar, rodSocket, probeJack);
  registerInstrumentPart(root, baseGroup, partsMeta.ms_base_housing, handles);

  // 2. CERAMIC HOTPLATE & HEATING ELEMENT (+Y)
  const plateGroup = new THREE.Group();
  const plateY = footH + 0.245;

  const heaterCoilOuter = new THREE.Mesh(new THREE.TorusGeometry(0.19, 0.015, 8, 28), heaterGlowMat);
  heaterCoilOuter.rotation.x = Math.PI / 2;
  heaterCoilOuter.position.set(0, plateY - 0.012, plateZ);
  const heaterCoilInner = new THREE.Mesh(new THREE.TorusGeometry(0.105, 0.014, 8, 22), heaterGlowMat);
  heaterCoilInner.rotation.x = Math.PI / 2;
  heaterCoilInner.position.set(0, plateY - 0.012, plateZ);

  const plateFrame = new THREE.Mesh(new THREE.BoxGeometry(0.74, 0.022, 0.68), navyMat);
  plateFrame.position.set(0, plateY + 0.004, plateZ);

  const ceramicTop = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.028, 0.62), ceramicWhite);
  ceramicTop.position.set(0, plateY + 0.02, plateZ);

  // Graphic target rings on glossy ceramic surface
  const ring1 = new THREE.Mesh(new THREE.TorusGeometry(0.20, 0.005, 6, 28), amberMat);
  ring1.rotation.x = Math.PI / 2;
  ring1.position.set(0, plateY + 0.036, plateZ);
  const ring2 = new THREE.Mesh(new THREE.TorusGeometry(0.11, 0.004, 6, 22), tealMat);
  ring2.rotation.x = Math.PI / 2;
  ring2.position.set(0, plateY + 0.036, plateZ);

  plateGroup.add(heaterCoilOuter, heaterCoilInner, plateFrame, ceramicTop, ring1, ring2);
  registerInstrumentPart(root, plateGroup, partsMeta.ms_ceramic_hotplate, handles);

  // 3. SUPPORT ROD & BOSSHEAD CLAMP (-X, +Y)
  const rodGroup = new THREE.Group();
  const rodX = -0.34;
  const rodZ = -0.34;
  const rodH = 0.88;

  const vRod = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.016, rodH, 12), steelMat);
  vRod.position.set(rodX, footH + 0.24 + rodH / 2, rodZ);
  const rodCap = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.024, 12), navyMat);
  rodCap.position.set(rodX, footH + 0.24 + rodH, rodZ);

  // Bosshead block & horizontal arm reaching over flask mouth
  const clampY = footH + 0.96;
  const bosshead = new THREE.Mesh(new THREE.BoxGeometry(0.068, 0.062, 0.064), navyMat);
  bosshead.position.set(rodX, clampY, rodZ);
  const thumbScrew = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.044, 10), tealMat);
  thumbScrew.rotation.z = Math.PI / 2;
  thumbScrew.position.set(rodX - 0.045, clampY, rodZ);

  const armDir = new THREE.Vector3(0.09 - rodX, 0, plateZ - rodZ);
  const armLen = armDir.length();
  const arm = new THREE.Mesh(new THREE.CylinderGeometry(0.011, 0.011, armLen, 10), steelMat);
  arm.position.set((rodX + 0.09) / 2, clampY, (rodZ + plateZ) / 2);
  arm.rotation.order = 'YXZ';
  arm.rotation.x = Math.PI / 2;
  arm.rotation.y = Math.atan2(armDir.x, armDir.z);

  const probeClamp = new THREE.Mesh(new THREE.TorusGeometry(0.028, 0.008, 6, 16), slateMat);
  probeClamp.rotation.x = Math.PI / 2;
  probeClamp.position.set(0.09, clampY, plateZ);

  rodGroup.add(vRod, rodCap, bosshead, thumbScrew, arm, probeClamp);
  registerInstrumentPart(root, rodGroup, partsMeta.ms_support_rod, handles);

  // 4. IMMERSION PT1000 PROBE & CABLE (+X, +Y)
  const probeGroup = new THREE.Group();
  const pX = 0.04;
  const pZ = plateZ + 0.01;

  const probeShaft = new THREE.Mesh(new THREE.CylinderGeometry(0.011, 0.009, 0.62, 12), steelMat);
  probeShaft.position.set(pX, footH + 0.66, pZ);
  const probeGrip = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.018, 0.09, 12), tealMat);
  probeGrip.position.set(pX, footH + 0.99, pZ);

  const cableCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(pX, footH + 1.03, pZ),
    new THREE.Vector3(0.22, footH + 1.06, -0.14),
    new THREE.Vector3(0.36, footH + 0.68, -0.34),
    new THREE.Vector3(0.28, footH + 0.14, -0.43),
  ]);
  const cableMesh = new THREE.Mesh(new THREE.TubeGeometry(cableCurve, 18, 0.008, 8, false), rubberMat);

  probeGroup.add(probeShaft, probeGrip, cableMesh);
  registerInstrumentPart(root, probeGroup, partsMeta.ms_pt1000_probe, handles);

  // 5. GLASS ERLENMEYER FLASK & PTFE STIR BAR (+Y, +Z)
  const flaskGroup = new THREE.Group();
  const fBaseY = plateY + 0.036;

  const flaskProfile = [
    new THREE.Vector2(0.0, 0.0),
    new THREE.Vector2(0.165, 0.0),
    new THREE.Vector2(0.185, 0.032),
    new THREE.Vector2(0.072, 0.30),
    new THREE.Vector2(0.072, 0.42),
    new THREE.Vector2(0.082, 0.432),
  ];
  const flaskMesh = new THREE.Mesh(new THREE.LatheGeometry(flaskProfile, 22), glassMat);
  flaskMesh.position.set(0, fBaseY, plateZ);

  const liqProfile = [
    new THREE.Vector2(0.0, 0.006),
    new THREE.Vector2(0.155, 0.006),
    new THREE.Vector2(0.172, 0.032),
    new THREE.Vector2(0.115, 0.185),
    new THREE.Vector2(0.0, 0.185),
  ];
  const liqMesh = new THREE.Mesh(new THREE.LatheGeometry(liqProfile, 20), liquidMat);
  liqMesh.position.set(0, fBaseY, plateZ);

  // White PTFE magnetic stir bar capsule resting inside flask bottom
  const stirBar = new THREE.Mesh(new THREE.CapsuleGeometry(0.017, 0.085, 6, 12), ptfeMat);
  stirBar.rotation.z = Math.PI / 2;
  stirBar.rotation.y = 0.4;
  stirBar.position.set(0, fBaseY + 0.025, plateZ);

  flaskGroup.add(flaskMesh, liqMesh, stirBar);
  registerInstrumentPart(root, flaskGroup, partsMeta.ms_flask_stirbar, handles);

  // 6. DUAL LCD DISPLAY & CONTROL KNOBS (+Z)
  const ctrlGroup = new THREE.Group();
  const ctrlPivot = new THREE.Group();
  ctrlPivot.position.set(0, footH + 0.125, 0.455);
  ctrlPivot.rotation.x = -0.34;

  const fascia = new THREE.Mesh(new THREE.BoxGeometry(0.86, 0.21, 0.046), navyMat);
  const lcd = new THREE.Mesh(
    new THREE.PlaneGeometry(0.50, 0.165),
    new THREE.MeshBasicMaterial({ map: createStirrerLcdTexture() })
  );
  lcd.position.set(0, 0, 0.025);

  // Left Temp knob (amber accent) & Right Stir knob (teal accent)
  [
    { x: -0.335, ring: amberMat },
    { x: 0.335, ring: tealMat },
  ].forEach((k) => {
    const kRing = new THREE.Mesh(new THREE.CylinderGeometry(0.056, 0.058, 0.014, 18), k.ring);
    kRing.rotation.x = Math.PI / 2;
    kRing.position.set(k.x, 0, 0.026);
    const kBody = new THREE.Mesh(new THREE.CylinderGeometry(0.044, 0.048, 0.05, 18), slateMat);
    kBody.rotation.x = Math.PI / 2;
    kBody.position.set(k.x, 0, 0.052);
    const kPtr = new THREE.Mesh(new THREE.BoxGeometry(0.01, 0.028, 0.012), bodyWhite);
    kPtr.position.set(k.x, 0.018, 0.078);
    ctrlPivot.add(kRing, kBody, kPtr);
  });

  ctrlPivot.add(fascia, lcd);
  ctrlGroup.add(ctrlPivot);
  registerInstrumentPart(root, ctrlGroup, partsMeta.ms_dual_lcd_knobs, handles);

  root.updateMatrixWorld(true);
  const boundingBox = new THREE.Box3().setFromObject(root);
  const triangleCount = countObjectTriangles(root);

  return { root, parts: handles, source: 'procedural', triangleCount, boundingBox };
}
