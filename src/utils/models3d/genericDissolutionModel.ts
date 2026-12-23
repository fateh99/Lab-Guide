import * as THREE from 'three';
import type {
  Instrument3DAssembly,
  Instrument3DCameraPreset,
  Instrument3DPartHandle,
  Instrument3DPartMetadata,
} from '../../types/instrument3DModel';
import { countObjectTriangles, registerInstrumentPart } from '../instrument3DGlbLoader';

export const partsMeta: Record<string, Instrument3DPartMetadata> = {
  ds_base_pillars: {
    id: 'ds_base_pillars',
    nameAr: 'الهيكل السفلي وأعمدة الدعم الجانبية',
    nameEn: 'Main Base Chassis & Twin Lift Pillars',
    roleAr:
      'قاعدة معدنية صلبة مزوّدة بعمودي رفع جانبيين يعزلان اهتزازات المحرك ويحملان جسر التقليب بارتفاع معياري متوازن وفق USP <711>.',
    roleEn:
      'Vibration-damped base chassis and twin precision guide pillars supporting the drive head strictly level above all six vessels.',
    specsAr: 'إطار خالٍ من الاهتزاز • عمودا رفع متزامنان • USP <711>',
    specsEn: 'Low-Vibration Chassis • Twin Pillars • USP <711>',
    accentHex: '#1E293B',
    explodeOffset: [0, 0, 0],
  },
  ds_water_bath: {
    id: 'ds_water_bath',
    nameAr: 'حوض التسخين المائي الشفاف ووحدة التدوير والسخان',
    nameEn: 'Transparent Water Bath Tank & Heater/Circulator',
    roleAr:
      'حوض أكريليك شفاف مملوء بالماء المقطر ويُدفأ عبر وحدة تدوير جانبية معزولة للحفاظ على ثبات الأوعية الستة عند 37.0 ± 0.5 °C.',
    roleEn:
      'Clear acrylic bath surrounding all six vessels, heated and circulated smoothly by the side heater module at 37.0 ± 0.5 °C.',
    specsAr: '37.0 ± 0.5 °C • تدوير جانبي هادئ • حوض شفاف',
    specsEn: '37.0 ± 0.5 °C • Side Circulator • Clear Acrylic Bath',
    accentHex: '#38BDF8',
    explodeOffset: [0, 0, 0.24],
  },
  ds_glass_vessels: {
    id: 'ds_glass_vessels',
    nameAr: 'الأوعية الزجاجية الستة وحلقات التثبيت ومنع التبخر',
    nameEn: '6 Hemispherical Glass Vessels & Evaporation Covers',
    roleAr:
      'ستة أوعية زجاجية نصف كروية القاع سعة 1000 mL مزودة بأغطية تقليل تبخر وحلقات تمركز دقيقة لمنع انحراف المحور.',
    roleEn:
      'Six USP 1000 mL hemispherical-bottom borosilicate vessels fitted with centered locking rings and low-evaporation covers.',
    specsAr: '6 أوعية × 1000 mL • قاع نصف كروي • أغطية منع التبخّر',
    specsEn: '6× 1000 mL Vessels • Hemispherical Base • Low-Evap Lids',
    accentHex: '#06B6D4',
    explodeOffset: [-0.28, 0.04, 0.28],
  },
  ds_drive_head: {
    id: 'ds_drive_head',
    nameAr: 'جسر المحرك العلوي وآلية الدوران المتزامنة',
    nameEn: 'Motorized Drive Head & Lifting Bridge',
    roleAr:
      'جسر علوي محكم يوزع عزم الدوران بالتساوي على المحاور الستة بسرعة ثابتة (50 / 75 / 100 RPM) مع رفع وهبوط آلي.',
    roleEn:
      'Synchronized belt-driven motorized bridge rotating all six spindles identically at setpoint RPM with automatic vertical lift.',
    specsAr: 'تزامن 6 محاور • مدى 25–250 RPM • رفع آلي',
    specsEn: '6-Spindle Sync Drive • 25–250 RPM • Motorized Lift',
    accentHex: '#0D9488',
    explodeOffset: [0, 0.34, -0.04],
  },
  ds_shafts_paddles: {
    id: 'ds_shafts_paddles',
    nameAr: 'أعمدة التقليب والمجاذيف/السلال القابلة للتبديل',
    nameEn: '6 Stirring Shafts with USP Paddles & Baskets',
    roleAr:
      'أعمدة فولاذية عالية الاستقامة تنتهي بثلاثة مجاذيف (USP Apparatus 2 — صف أمامي) وثلاث سلال دوارة (Apparatus 1 — صف خلفي) لإبراز النمطين معاً.',
    roleEn:
      'Runout-verified stainless shafts carrying 3 USP Apparatus 2 paddles (front row) and 3 Apparatus 1 baskets (rear row).',
    specsAr: 'Apparatus 1 (سلة) + 2 (مجذاف) • استقامة محور عالية',
    specsEn: '3× USP Paddles & 3× Baskets • Low Runout Shafts',
    accentHex: '#64748B',
    explodeOffset: [0, 0.24, 0.34],
  },
  ds_cannula_manifold: {
    id: 'ds_cannula_manifold',
    nameAr: 'مشعب قنيات السحب التلقائي ومسبار الحرارة',
    nameEn: 'Autosampling Cannula Manifold & Temp Probe',
    roleAr:
      'قنيات سحب فولاذية مزوّدة بمرشحات طرفية تُغمر في منتصف منطقة السحب القياسية، مع مسبار Pt100 للتحقق من حرارة الوسط قبل السحب.',
    roleEn:
      'Precision stainless sampling cannulas with inline filter tips positioned in the compendial sampling zone alongside a Pt100 bath probe.',
    specsAr: '6 قنيات سحب تلقائي • فلاتر طرفية • مسبار Pt100',
    specsEn: '6 Auto-Sample Cannulas • Filter Tips • Pt100 Probe',
    accentHex: '#F59E0B',
    explodeOffset: [0.30, 0.22, 0.08],
  },
  ds_touchscreen: {
    id: 'ds_touchscreen',
    nameAr: 'شاشة التحكم الرقمية بالسرعة والحرارة',
    nameEn: 'Front Touchscreen — 37.0 °C / 50 RPM',
    roleAr:
      'واجهة أمامية مائلة تعرض درجة حرارة الحمام (37.0 °C)، وسرعة الدوران (50 RPM)، ومؤقت نقاط السحب المبرمج.',
    roleEn:
      'Angled capacitive display reporting bath temperature (37.0 °C), spindle speed (50 RPM), and programmed pull-time countdowns.',
    specsAr: '37.0 °C / 50 RPM • جدول نقاط السحب • USP <711>',
    specsEn: '37.0 °C / 50 RPM • Pull Schedule • 21 CFR Ready',
    accentHex: '#0284C7',
    explodeOffset: [0.28, 0.04, 0.36],
  },
};

export const cameraPreset: Instrument3DCameraPreset = {
  viewDirection: [1.80, 0.92, 3.05],
  fovDeg: 36,
  targetHeightFill: 0.66,
  usableHeightMarginFactor: 0.94,
  targetWidthFill: 0.85,
};

function createDissolutionScreenTexture(): THREE.CanvasTexture {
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
    ctx.fillStyle = '#06b6d4';
    ctx.fillRect(18, 18, 10, 140);

    ctx.fillStyle = '#94a3b8';
    ctx.font = 'bold 16px ui-monospace, monospace';
    ctx.fillText('USP DISSOLUTION  •  APP 1 & 2', 42, 42);

    ctx.fillStyle = '#fbbf24';
    ctx.font = 'bold 48px ui-monospace, monospace';
    ctx.fillText('37.0°C', 42, 106);

    ctx.fillStyle = '#38bdf8';
    ctx.font = 'bold 48px ui-monospace, monospace';
    ctx.fillText('50', 274, 106);
    ctx.font = 'bold 22px ui-monospace, monospace';
    ctx.fillStyle = '#2dd4bf';
    ctx.fillText('RPM', 352, 104);

    ctx.fillStyle = '#10b981';
    ctx.font = 'bold 16px ui-monospace, monospace';
    ctx.fillText('● PULL 2/6   •   00:15:00   •   LOCKED', 42, 148);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  return tex;
}

export function build(): Instrument3DAssembly {
  const root = new THREE.Group();
  root.name = 'generic_dissolution_procedural';
  const handles: Instrument3DPartHandle[] = [];

  const bodyWhite = new THREE.MeshStandardMaterial({ color: 0xeef3f8, roughness: 0.34, metalness: 0.12 });
  const navyMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.42, metalness: 0.3 });
  const slateMat = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.46, metalness: 0.36 });
  const steelMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.18, metalness: 0.9 });
  const tealMat = new THREE.MeshStandardMaterial({ color: 0x0d9488, roughness: 0.28, metalness: 0.24 });
  const cyanMat = new THREE.MeshStandardMaterial({ color: 0x06b6d4, roughness: 0.28, metalness: 0.22 });
  const amberMat = new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.32, metalness: 0.2 });
  const rubberMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.9 });
  const bathGlass = new THREE.MeshStandardMaterial({
    color: 0xdbeafe,
    transparent: true,
    opacity: 0.24,
    roughness: 0.08,
    depthWrite: false,
    side: THREE.DoubleSide,
  });
  const vesselGlass = new THREE.MeshStandardMaterial({
    color: 0xe0f2fe,
    transparent: true,
    opacity: 0.42,
    roughness: 0.08,
    depthWrite: false,
    side: THREE.DoubleSide,
  });
  const waterMat = new THREE.MeshStandardMaterial({
    color: 0x38bdf8,
    transparent: true,
    opacity: 0.30,
    roughness: 0.1,
    depthWrite: false,
  });

  const footH = 0.036;
  const W = 1.28;
  const D = 0.80;

  // Compact 2 rows × 3 columns vessel grid
  const xs = [-0.34, 0, 0.34];
  const zs = [0.16, -0.16];

  // 1. MAIN BASE CHASSIS & TWIN LIFT PILLARS (FIXED)
  const baseGroup = new THREE.Group();
  [
    [-0.54, -0.32],
    [0.54, -0.32],
    [-0.54, 0.32],
    [0.54, 0.32],
  ].forEach(([fx, fz]) => {
    const f = new THREE.Mesh(new THREE.CylinderGeometry(0.048, 0.056, footH, 12), rubberMat);
    f.position.set(fx, footH / 2, fz);
    baseGroup.add(f);
  });

  const skirt = new THREE.Mesh(new THREE.BoxGeometry(W, 0.085, D), navyMat);
  skirt.position.set(0, footH + 0.0425, 0);
  const deck = new THREE.Mesh(new THREE.BoxGeometry(W - 0.02, 0.14, D - 0.02), bodyWhite);
  deck.position.set(0, footH + 0.155, 0);
  const trim = new THREE.Mesh(new THREE.BoxGeometry(W, 0.024, D), tealMat);
  trim.position.set(0, footH + 0.22, 0);

  // Twin side lifting guide pillars
  [-0.58, 0.58].forEach((px) => {
    const pillar = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.88, 0.16), slateMat);
    pillar.position.set(px, footH + 0.66, -0.18);
    const chrome = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.88, 12), steelMat);
    chrome.position.set(px, footH + 0.66, -0.06);
    baseGroup.add(pillar, chrome);
  });
  baseGroup.add(skirt, deck, trim);
  registerInstrumentPart(root, baseGroup, partsMeta.ds_base_pillars, handles);

  // 2. TRANSPARENT WATER BATH TANK & HEATER/CIRCULATOR (+Z)
  const bathGroup = new THREE.Group();
  const bY = footH + 0.235;
  const bW = 1.06;
  const bD = 0.66;
  const bH = 0.38;

  const wF = new THREE.Mesh(new THREE.BoxGeometry(bW, bH, 0.018), bathGlass);
  wF.position.set(0, bY + bH / 2, bD / 2);
  const wB = wF.clone();
  wB.position.z = -bD / 2;
  const wL = new THREE.Mesh(new THREE.BoxGeometry(0.018, bH, bD), bathGlass);
  wL.position.set(-bW / 2, bY + bH / 2, 0);
  const wR = wL.clone();
  wR.position.x = bW / 2;
  const bRim = new THREE.Mesh(new THREE.BoxGeometry(bW + 0.02, 0.022, 0.026), tealMat);
  bRim.position.set(0, bY + bH, bD / 2);
  const bWater = new THREE.Mesh(new THREE.BoxGeometry(bW - 0.04, 0.27, bD - 0.04), waterMat);
  bWater.position.set(0, bY + 0.145, 0);

  // Side compact heater/circulator module attached neatly to -X side of bath
  const heater = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.34, 0.26), navyMat);
  heater.position.set(-bW / 2 - 0.09, bY + 0.18, -0.10);
  const hAccent = new THREE.Mesh(new THREE.BoxGeometry(0.19, 0.026, 0.27), cyanMat);
  hAccent.position.set(-bW / 2 - 0.09, bY + 0.34, -0.10);

  bathGroup.add(wF, wB, wL, wR, bRim, bWater, heater, hAccent);
  registerInstrumentPart(root, bathGroup, partsMeta.ds_water_bath, handles);

  // 3. 6 HEMISPHERICAL GLASS VESSELS & EVAPORATION COVERS (-X, +Z)
  const vesselsGroup = new THREE.Group();
  const vProfile = [
    new THREE.Vector2(0.0, 0.0),
    new THREE.Vector2(0.078, 0.015),
    new THREE.Vector2(0.118, 0.07),
    new THREE.Vector2(0.122, 0.12),
    new THREE.Vector2(0.122, 0.36),
    new THREE.Vector2(0.132, 0.37),
  ];
  const vGeo = new THREE.LatheGeometry(vProfile, 18);
  const medGeo = new THREE.CylinderGeometry(0.112, 0.112, 0.22, 16);
  const ringGeo = new THREE.TorusGeometry(0.128, 0.011, 6, 18);

  zs.forEach((vz) => {
    xs.forEach((vx) => {
      const vMesh = new THREE.Mesh(vGeo, vesselGlass);
      vMesh.position.set(vx, bY + 0.03, vz);
      const med = new THREE.Mesh(medGeo, waterMat);
      med.position.set(vx, bY + 0.18, vz);
      const cover = new THREE.Mesh(ringGeo, tealMat);
      cover.rotation.x = Math.PI / 2;
      cover.position.set(vx, bY + 0.40, vz);
      vesselsGroup.add(vMesh, med, cover);
    });
  });
  registerInstrumentPart(root, vesselsGroup, partsMeta.ds_glass_vessels, handles);

  // 4. MOTORIZED DRIVE HEAD & LIFTING BRIDGE (+Y)
  const headGroup = new THREE.Group();
  const hY = footH + 0.96;
  const bridge = new THREE.Mesh(new THREE.BoxGeometry(1.24, 0.16, 0.62), bodyWhite);
  bridge.position.set(0, hY, -0.02);
  const bridgeCap = new THREE.Mesh(new THREE.BoxGeometry(1.26, 0.05, 0.64), navyMat);
  bridgeCap.position.set(0, hY + 0.10, -0.02);
  const frontBand = new THREE.Mesh(new THREE.BoxGeometry(1.26, 0.026, 0.03), tealMat);
  frontBand.position.set(0, hY - 0.04, 0.30);

  // Subtle spindle collet hubs protruding beneath bridge
  zs.forEach((vz) => {
    xs.forEach((vx) => {
      const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.028, 0.048, 12), slateMat);
      hub.position.set(vx, hY - 0.10, vz);
      headGroup.add(hub);
    });
  });
  headGroup.add(bridge, bridgeCap, frontBand);
  registerInstrumentPart(root, headGroup, partsMeta.ds_drive_head, handles);

  // 5. 6 STIRRING SHAFTS: 3 USP PADDLES (FRONT) + 3 BASKETS (REAR) (+Y, +Z)
  const shaftsGroup = new THREE.Group();
  zs.forEach((vz, rIdx) => {
    xs.forEach((vx) => {
      const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.011, 0.011, 0.56, 10), steelMat);
      shaft.position.set(vx, bY + 0.42, vz);
      shaftsGroup.add(shaft);

      if (rIdx === 0) {
        // USP Apparatus 2: flat trapezoidal stirring paddle
        const paddle = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.055, 0.012), steelMat);
        paddle.position.set(vx, bY + 0.145, vz);
        shaftsGroup.add(paddle);
      } else {
        // USP Apparatus 1: cylindrical mesh basket
        const basket = new THREE.Mesh(
          new THREE.CylinderGeometry(0.042, 0.042, 0.088, 12),
          new THREE.MeshStandardMaterial({ color: 0x94a3b8, roughness: 0.35, metalness: 0.85, wireframe: false })
        );
        basket.position.set(vx, bY + 0.165, vz);
        const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.046, 0.046, 0.016, 12), cyanMat);
        cap.position.set(vx, bY + 0.21, vz);
        shaftsGroup.add(basket, cap);
      }
    });
  });
  registerInstrumentPart(root, shaftsGroup, partsMeta.ds_shafts_paddles, handles);

  // 6. AUTOSAMPLING CANNULA MANIFOLD & TEMP PROBE (+X, +Y)
  const manGroup = new THREE.Group();
  const rail = new THREE.Mesh(new THREE.BoxGeometry(0.84, 0.032, 0.045), amberMat);
  rail.position.set(0, bY + 0.52, -0.02);
  manGroup.add(rail);
  xs.forEach((vx) => {
    const can = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, 0.28, 8), steelMat);
    can.position.set(vx + 0.05, bY + 0.36, 0.16);
    const tip = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.012, 0.024, 8), amberMat);
    tip.position.set(vx + 0.05, bY + 0.22, 0.16);
    manGroup.add(can, tip);
  });
  const pt100 = new THREE.Mesh(new THREE.CylinderGeometry(0.01, 0.01, 0.32, 8), cyanMat);
  pt100.position.set(0.46, bY + 0.30, 0.0);
  manGroup.add(pt100);
  registerInstrumentPart(root, manGroup, partsMeta.ds_cannula_manifold, handles);

  // 7. FRONT TOUCHSCREEN — 37.0 °C / 50 RPM (+X, +Z)
  const uiGroup = new THREE.Group();
  const scrPivot = new THREE.Group();
  scrPivot.position.set(0, footH + 0.125, 0.42);
  scrPivot.rotation.x = -0.32;
  const bezel = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.19, 0.042), navyMat);
  const lcd = new THREE.Mesh(
    new THREE.PlaneGeometry(0.68, 0.155),
    new THREE.MeshBasicMaterial({ map: createDissolutionScreenTexture() })
  );
  lcd.position.set(0, 0, 0.023);
  scrPivot.add(bezel, lcd);
  uiGroup.add(scrPivot);
  registerInstrumentPart(root, uiGroup, partsMeta.ds_touchscreen, handles);

  root.updateMatrixWorld(true);
  const boundingBox = new THREE.Box3().setFromObject(root);
  const triangleCount = countObjectTriangles(root);

  return { root, parts: handles, source: 'procedural', triangleCount, boundingBox };
}
