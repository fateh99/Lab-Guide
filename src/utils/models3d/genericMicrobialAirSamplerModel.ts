import * as THREE from 'three';
import type {
  Instrument3DAssembly,
  Instrument3DCameraPreset,
  Instrument3DPartHandle,
  Instrument3DPartMetadata,
} from '../../types/instrument3DModel';
import { countObjectTriangles, registerInstrumentPart } from '../instrument3DGlbLoader';

export const partsMeta: Record<string, Instrument3DPartMetadata> = {
  mas_body_handle: {
    id: 'mas_body_handle',
    nameAr: 'جسم الجهاز الرئيسي والبطارية ومقبض الحمل',
    nameEn: 'Anodized Body, Battery Base & Side Handle',
    roleAr:
      'هيكل أسطواني/مخروطي مدمج من الألمنيوم المؤكسد الفضي بلمسة فيروزية مع بطارية قابلة لإعادة الشحن ومقبض جانبي لحمل الجهاز في الغرف النظيفة.',
    roleEn:
      'Compact anodized silver and teal cylindrical housing containing the Li-ion battery pack, tripod mount base, and ergonomic side carry handle.',
    specsAr: 'ألمنيوم مؤكسد • بطارية متنقلة • مقاوم للمطهرات',
    specsEn: 'Anodized Aluminum • Battery Base • Side Handle',
    accentHex: '#1E293B',
    explodeOffset: [0, 0, 0],
  },
  mas_impaction_lid: {
    id: 'mas_impaction_lid',
    nameAr: 'رأس الصدم الهوائي المثقّب القابل للتعقيم',
    nameEn: 'Autoclavable Perforated Impaction Lid',
    roleAr:
      'غطاء رأس سحب مثقّب دقيق من الفولاذ المقاوم للصدأ (300/400 ثقب) يسرّع تيار الهواء لتصطدم الجراثيم الحية مباشرةً بسطح الآجار.',
    roleEn:
      'Autoclavable precision-perforated stainless steel impaction head accelerating airborne microbes directly onto the agar surface.',
    specsAr: 'قابل للتعقيم بالأوتوكلاف • ثقوب مصفوفة دقيقة • دقة صدم',
    specsEn: 'Autoclavable 316L Head • Radial Perforations • Bayonet Lock',
    accentHex: '#0D9488',
    explodeOffset: [0, 0.24, 0.08],
  },
  mas_petri_dish: {
    id: 'mas_petri_dish',
    nameAr: 'طبق بتري الآجار 90 مم ومشابك التثبيت الثلاثة',
    nameEn: '90 mm Agar Petri Dish & Retaining Clips',
    roleAr:
      'طبق بتري قياسي بقطر 90 مم مملوء بوسط آجار غذائي (TSA/SDA) ومثبّت بثلاثة مشابك معدنية مرنة لضمان المسافة القياسية أسفل الرأس المثقّب.',
    roleEn:
      'Standard 90 mm agar Petri dish (TSA/SDA) secured by three spring-loaded retaining clips maintaining exact impaction spacing.',
    specsAr: 'طبق بتري 90 مم • 3 مشابك تثبيت • آجار TSA/SDA',
    specsEn: '90 mm Agar Dish • 3 Retaining Clips • Precise Spacing',
    accentHex: '#F59E0B',
    explodeOffset: [0, 0.14, 0.14],
  },
  mas_turbine_flow: {
    id: 'mas_turbine_flow',
    nameAr: 'مروحة السحب عالية الدقة ومستشعر التدفق',
    nameEn: 'Brushless Turbine Fan & Mass Flow Sensor',
    roleAr:
      'مروحة توربينية عديمة الفحمات مع مستشعر تدفق كتلي تحافظ على سرعة سحب ثابتة (100 L/min) لتحقيق حجم عينة موثوق قدره 1000 L.',
    roleEn:
      'Internal brushless turbine impeller and thermal mass flow sensor regulating constant 100 L/min intake across a 1000 L sample cycle.',
    specsAr: 'تدفق 100 L/min • تعويض ضغط تلقائي • حجم 1000 L',
    specsEn: 'Brushless Turbine • 100 L/min • Mass Flow Control',
    accentHex: '#06B6D4',
    explodeOffset: [-0.20, 0.10, 0],
  },
  mas_oled_console: {
    id: 'mas_oled_console',
    nameAr: 'لوحة التحكم وشاشة ضبط حجم العينة',
    nameEn: 'Sloped OLED Console — 1000 L / Delay',
    roleAr:
      'واجهة أمامية مائلة تعرض حجم السحب المستهدف (1000 L) ومعدل التدفق (100 L/min) ومؤقت التأخير قبل بدء السحب.',
    roleEn:
      'Angled OLED control console showing programmed air volume (1000 L), flow rate (100 L/min), and pre-sampling start delay.',
    specsAr: '1000 L / 100 L/min • مؤقت تأخير • EU Annex 1',
    specsEn: '1000 L / 100 L/min • Start Delay • OLED Readout',
    accentHex: '#0284C7',
    explodeOffset: [0.16, 0.04, 0.22],
  },
};

export const cameraPreset: Instrument3DCameraPreset = {
  viewDirection: [1.80, 0.96, 3.04],
  fovDeg: 36,
  targetHeightFill: 0.65,
  usableHeightMarginFactor: 0.94,
  targetWidthFill: 0.85,
};

function createImpactionPlateTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const cx = 256, cy = 256;
    const grad = ctx.createRadialGradient(cx, cy, 20, cx, cy, 250);
    grad.addColorStop(0, '#eef2f6');
    grad.addColorStop(1, '#cbd5e1');
    ctx.fillStyle = grad;
    ctx.beginPath(); ctx.arc(cx, cy, 252, 0, Math.PI * 2); ctx.fill();

    // Subtle concentric rings of precision laser-drilled holes (lightweight texture!)
    ctx.fillStyle = '#0f172a';
    const rings = [
      { r: 40, n: 8, s: 5 },
      { r: 78, n: 16, s: 5 },
      { r: 118, n: 24, s: 5 },
      { r: 158, n: 32, s: 5 },
      { r: 196, n: 36, s: 4.5 },
    ];
    for (const ring of rings) {
      for (let i = 0; i < ring.n; i++) {
        const a = (i / ring.n) * Math.PI * 2;
        ctx.beginPath();
        ctx.arc(cx + Math.cos(a) * ring.r, cy + Math.sin(a) * ring.r, ring.s, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    ctx.strokeStyle = '#0d9488';
    ctx.lineWidth = 10;
    ctx.beginPath(); ctx.arc(cx, cy, 238, 0, Math.PI * 2); ctx.stroke();
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  return tex;
}

function createSamplerScreenTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 448;
  canvas.height = 192;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#07131e';
    ctx.fillRect(0, 0, 448, 192);
    ctx.strokeStyle = '#0d9488';
    ctx.lineWidth = 4;
    ctx.strokeRect(6, 6, 436, 180);

    ctx.fillStyle = '#94a3b8';
    ctx.font = 'bold 16px ui-monospace, monospace';
    ctx.fillText('VIABLE AIR SAMPLER • IMPACT', 20, 34);

    ctx.fillStyle = '#38bdf8';
    ctx.font = 'bold 54px ui-monospace, monospace';
    ctx.fillText('1000 L', 20, 104);

    ctx.fillStyle = '#2dd4bf';
    ctx.font = 'bold 26px ui-monospace, monospace';
    ctx.fillText('100 L/min', 256, 98);

    ctx.fillStyle = '#34d399';
    ctx.font = 'bold 20px ui-monospace, monospace';
    ctx.fillText('● DELAY: 00:30  •  90 mm TSA', 20, 156);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

export function build(): Instrument3DAssembly {
  const root = new THREE.Group();
  root.name = 'generic_microbial_air_sampler_procedural';
  const handles: Instrument3DPartHandle[] = [];

  const silverMat = new THREE.MeshStandardMaterial({ color: 0xdbe3ec, roughness: 0.22, metalness: 0.84 });
  const navyMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.42, metalness: 0.34 });
  const slateMat = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.46, metalness: 0.40 });
  const tealMat = new THREE.MeshStandardMaterial({ color: 0x0d9488, roughness: 0.28, metalness: 0.24 });
  const cyanMat = new THREE.MeshStandardMaterial({ color: 0x06b6d4, roughness: 0.26, metalness: 0.22 });
  const agarMat = new THREE.MeshStandardMaterial({ color: 0xfde68a, roughness: 0.45, metalness: 0.02 });
  const rubberMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.90 });
  const dishGlassMat = new THREE.MeshStandardMaterial({
    color: 0xdbeafe,
    transparent: true,
    opacity: 0.42,
    roughness: 0.08,
    depthWrite: false,
    side: THREE.DoubleSide,
  });

  const footH = 0.036;

  // 1. ANODIZED BODY, BATTERY BASE & SIDE HANDLE (FIXED)
  const bodyGroup = new THREE.Group();
  [0, Math.PI * 2 / 3, Math.PI * 4 / 3].forEach((a) => {
    const f = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.040, footH, 12), rubberMat);
    f.position.set(Math.cos(a) * 0.17, footH / 2, Math.sin(a) * 0.17);
    bodyGroup.add(f);
  });

  const baseRing = new THREE.Mesh(new THREE.CylinderGeometry(0.21, 0.225, 0.10, 28), navyMat);
  baseRing.position.set(0, footH + 0.05, 0);
  const bodyShell = new THREE.Mesh(new THREE.CylinderGeometry(0.235, 0.205, 0.30, 30), silverMat);
  bodyShell.position.set(0, footH + 0.25, 0);
  const tealCollar = new THREE.Mesh(new THREE.TorusGeometry(0.236, 0.012, 8, 30), tealMat);
  tealCollar.rotation.x = Math.PI / 2;
  tealCollar.position.set(0, footH + 0.36, 0);

  // Exhaust vent slots around lower body
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    const slot = new THREE.Mesh(new THREE.BoxGeometry(0.042, 0.016, 0.012), slateMat);
    slot.position.set(Math.cos(a) * 0.215, footH + 0.14, Math.sin(a) * 0.215);
    slot.rotation.y = -a + Math.PI / 2;
    bodyGroup.add(slot);
  }

  // Ergonomic side carry handle
  const hTop = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.028, 0.042), navyMat);
  hTop.position.set(-0.27, footH + 0.30, 0);
  const hBot = hTop.clone();
  hBot.position.y = footH + 0.16;
  const hBar = new THREE.Mesh(new THREE.BoxGeometry(0.030, 0.17, 0.042), tealMat);
  hBar.position.set(-0.31, footH + 0.23, 0);

  bodyGroup.add(baseRing, bodyShell, tealCollar, hTop, hBot, hBar);
  registerInstrumentPart(root, bodyGroup, partsMeta.mas_body_handle, handles);

  // 2. AUTOCLAVABLE PERFORATED IMPACTION LID (+Y, +Z)
  const lidGroup = new THREE.Group();
  const lidY = footH + 0.44;
  const lidWall = new THREE.Mesh(new THREE.CylinderGeometry(0.228, 0.238, 0.095, 30), silverMat);
  lidWall.position.set(0, lidY + 0.048, 0);
  const lidRim = new THREE.Mesh(new THREE.TorusGeometry(0.228, 0.010, 8, 30), navyMat);
  lidRim.rotation.x = Math.PI / 2;
  lidRim.position.set(0, lidY + 0.095, 0);
  // Crisp radial perforated impaction face via lightweight CanvasTexture
  const perfPlate = new THREE.Mesh(
    new THREE.CircleGeometry(0.224, 30),
    new THREE.MeshBasicMaterial({ map: createImpactionPlateTexture() })
  );
  perfPlate.rotation.x = -Math.PI / 2;
  perfPlate.position.set(0, lidY + 0.097, 0);
  lidGroup.add(lidWall, lidRim, perfPlate);
  registerInstrumentPart(root, lidGroup, partsMeta.mas_impaction_lid, handles);

  // 3. 90 mm AGAR PETRI DISH & RETAINING CLIPS (+Y)
  const petriGroup = new THREE.Group();
  const pY = footH + 0.405;
  const dishWall = new THREE.Mesh(new THREE.CylinderGeometry(0.162, 0.162, 0.038, 26), dishGlassMat);
  dishWall.position.set(0, pY + 0.018, 0);
  const agar = new THREE.Mesh(new THREE.CylinderGeometry(0.152, 0.152, 0.020, 24), agarMat);
  agar.position.set(0, pY + 0.014, 0);
  // 3 spring retaining clips gripping the Petri dish
  [0.2, 2.29, 4.39].forEach((a) => {
    const clip = new THREE.Mesh(new THREE.BoxGeometry(0.026, 0.046, 0.022), cyanMat);
    clip.position.set(Math.cos(a) * 0.172, pY + 0.020, Math.sin(a) * 0.172);
    clip.rotation.y = -a;
    petriGroup.add(clip);
  });
  petriGroup.add(dishWall, agar);
  registerInstrumentPart(root, petriGroup, partsMeta.mas_petri_dish, handles);

  // 4. BRUSHLESS TURBINE FAN & MASS FLOW SENSOR (-X, +Y)
  const fanGroup = new THREE.Group();
  const fanHub = new THREE.Mesh(new THREE.CylinderGeometry(0.056, 0.056, 0.068, 16), navyMat);
  fanHub.position.set(0, footH + 0.28, 0);
  for (let b = 0; b < 5; b++) {
    const a = (b / 5) * Math.PI * 2;
    const blade = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.012, 0.038), cyanMat);
    blade.position.set(Math.cos(a) * 0.095, footH + 0.28, Math.sin(a) * 0.095);
    blade.rotation.y = -a;
    blade.rotation.x = 0.35;
    fanGroup.add(blade);
  }
  const flowSensor = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.04, 0.08), tealMat);
  flowSensor.position.set(0.06, footH + 0.34, 0.05);
  fanGroup.add(fanHub, flowSensor);
  registerInstrumentPart(root, fanGroup, partsMeta.mas_turbine_flow, handles);

  // 5. SLOPED OLED CONSOLE — 1000 L / Delay (+X, +Z)
  const uiGroup = new THREE.Group();
  const scrPivot = new THREE.Group();
  scrPivot.position.set(0, footH + 0.24, 0.228);
  scrPivot.rotation.x = -0.22;
  const bezel = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.135, 0.028), navyMat);
  const trim = new THREE.Mesh(new THREE.BoxGeometry(0.288, 0.012, 0.034), tealMat);
  trim.position.set(0, -0.068, 0);
  const lcd = new THREE.Mesh(new THREE.PlaneGeometry(0.248, 0.105), new THREE.MeshBasicMaterial({ map: createSamplerScreenTexture() }));
  lcd.position.set(0, 0.004, 0.016);
  scrPivot.add(bezel, trim, lcd);
  uiGroup.add(scrPivot);
  registerInstrumentPart(root, uiGroup, partsMeta.mas_oled_console, handles);

  root.updateMatrixWorld(true);
  const boundingBox = new THREE.Box3().setFromObject(root);
  const triangleCount = countObjectTriangles(root);

  return { root, parts: handles, source: 'procedural', triangleCount, boundingBox };
}
