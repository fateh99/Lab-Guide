import * as THREE from 'three';
import type {
  Instrument3DAssembly,
  Instrument3DCameraPreset,
  Instrument3DPartHandle,
  Instrument3DPartMetadata,
} from '../../types/instrument3DModel';
import { countObjectTriangles, registerInstrumentPart } from '../instrument3DGlbLoader';

export const partsMeta: Record<string, Instrument3DPartMetadata> = {
  pft_base_column: {
    id: 'pft_base_column',
    nameAr: 'القاعدة الثقيلة والعمود الرأسي الخلفي',
    nameEn: 'Weighted Base Frame & Graduated Vertical Column',
    roleAr:
      'قاعدة ألمنيوم/كحلية ثقيلة تضمن ثبات الجهاز أثناء التدفق، يتصل بها عمود رأسي مدرج بمسطرة لرفع وخفض القمع بدقة.',
    roleEn:
      'Heavy aluminum and navy leveling base anchored to a rigid graduated vertical column for repeatable funnel height adjustment.',
    specsAr: 'قاعدة ثقيلة • عمود مدرج رأسي • ثبات خالٍ من الاهتزاز',
    specsEn: 'Weighted Base • Graduated Column • Leveling Feet',
    accentHex: '#1E293B',
    explodeOffset: [0, 0, 0],
  },
  pft_platform_cone: {
    id: 'pft_platform_cone',
    nameAr: 'القرص الأفقي المدرج ومخروط المسحوق الاختباري',
    nameEn: 'Circular Flow Platform & Powder Cone Mound',
    roleAr:
      'قرص تجميع دائري مستوٍ بقطر معياري (100 mm) وتدريجات شعاعية يتشكل فوقه مخروط متماثل من المسحوق الأبيض/العاجي لحساب زاوية الراحة.',
    roleEn:
      'Standardized circular receiver disc engraved with radial graduations collecting a symmetrical ivory powder cone for angle of repose testing.',
    specsAr: 'قرص مدرّج 100 mm • مخروط مسحوق متماثل • USP <1174>',
    specsEn: 'Graduated 100 mm Disc • Powder Cone • USP <1174>',
    accentHex: '#F59E0B',
    explodeOffset: [0, 0.02, 0.24],
  },
  pft_stainless_funnel: {
    id: 'pft_stainless_funnel',
    nameAr: 'القمع المخروطي المصقول من الفولاذ المقاوم للصدأ وحامل التثبيت',
    nameEn: 'Stainless Flow Funnel & Height Bracket',
    roleAr:
      'قمع مخروطي مصقول داخلياً من الفولاذ المقاوم للصدأ (316L) يقلل احتكاك الجسيمات ويُثبَّت بارتفاع قياسي عبر ذراع حامل متين.',
    roleEn:
      'Mirror-polished 316L stainless steel conical hopper clamped to an adjustable height bracket minimizing wall friction during discharge.',
    specsAr: 'فولاذ 316L مصقول • حامل ارتفاع متدرج • سعة 100 g',
    specsEn: 'Polished 316L Funnel • Height Clamp • Low Friction',
    accentHex: '#0D9488',
    explodeOffset: [0, 0.16, 0],
  },
  pft_orifice_gate: {
    id: 'pft_orifice_gate',
    nameAr: 'الفوهة السفلية القابلة للتبديل وبوابة الإغلاق المنزلقة',
    nameEn: 'Interchangeable Orifice Disc & Sliding Gate',
    roleAr:
      'مجموعة فوهة سفلية قابلة للاستبدال (10 / 15 / 25 mm) مع صمام إغلاق منزلق لتحرير تدفق المسحوق لحظة بدء التوقيت.',
    roleEn:
      'Quick-change stainless orifice nozzle (10/15/25 mm) paired with a manual sliding shutter gate releasing the powder charge instantaneously.',
    specsAr: 'فوهات 10/15/25 mm • بوابة إغلاق منزلقة • فتح فوري',
    specsEn: 'Interchangeable Orifice • Sliding Shutter Gate',
    accentHex: '#06B6D4',
    explodeOffset: [-0.20, 0.04, 0.16],
  },
  pft_angle_gauge: {
    id: 'pft_angle_gauge',
    nameAr: 'ذراع قياس ارتفاع المخروط ومؤشر الزاوية',
    nameEn: 'Height Gauge / Digital Angle of Repose Indicator',
    roleAr:
      'مقياس ارتفاع رأسي مزلق مع مؤشر رقمي لزاوية الراحة (θ° / h) يحدد ارتفاع قمة المخروط تلقائياً لحساب tan(θ) = 2h/d.',
    roleEn:
      'Sliding vertical height probe with digital angle of repose indicator (θ° / h) reading cone peak height to compute flow class directly.',
    specsAr: 'θ° / h رقمي • دقة 0.1° • حساب فوري للانسيابية',
    specsEn: 'θ° / h Readout • 0.1° Resolution • Peak Gauge',
    accentHex: '#38BDF8',
    explodeOffset: [0.22, 0.14, 0.02],
  },
  pft_timer_display: {
    id: 'pft_timer_display',
    nameAr: 'وحدة العرض الرقمية والمؤقت',
    nameEn: 'Base Digital Timer & Flow Rate Display — g/s',
    roleAr:
      'شاشة رقمية مدمجة بالقاعدة تعرض معدل الانسياب الكتلي (g/s) وزمن التفريغ وزاوية الراحة المقيسة.',
    roleEn:
      'Integrated front base LCD showing mass flow rate (g/s), elapsed discharge time, and calculated angle of repose classification.',
    specsAr: 'g/s / θ° / Timer • تقييم فوري للانسيابية • USP <1174>',
    specsEn: 'g/s Flow Rate • Timer • Repose Angle',
    accentHex: '#0284C7',
    explodeOffset: [0.08, 0.02, 0.22],
  },
};

export const cameraPreset: Instrument3DCameraPreset = {
  viewDirection: [1.82, 0.90, 3.10],
  fovDeg: 36,
  targetHeightFill: 0.67,
  usableHeightMarginFactor: 0.94,
  targetWidthFill: 0.85,
};

function createFlowScreenTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 448;
  canvas.height = 176;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#07131e';
    ctx.fillRect(0, 0, 448, 176);
    ctx.strokeStyle = '#0d9488';
    ctx.lineWidth = 4;
    ctx.strokeRect(6, 6, 436, 164);

    ctx.fillStyle = '#94a3b8';
    ctx.font = 'bold 16px ui-monospace, monospace';
    ctx.fillText('POWDER FLOW  •  USP <1174>', 20, 34);

    ctx.fillStyle = '#38bdf8';
    ctx.font = 'bold 46px ui-monospace, monospace';
    ctx.fillText('12.4 g/s', 20, 96);

    ctx.fillStyle = '#fbbf24';
    ctx.font = 'bold 34px ui-monospace, monospace';
    ctx.fillText('θ 31.8°', 274, 94);

    ctx.fillStyle = '#34d399';
    ctx.font = 'bold 20px ui-monospace, monospace';
    ctx.fillText('● GOOD FLOW   •   h = 31.0 mm', 20, 146);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

function createPlatformDialTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#e2e8f0';
    ctx.beginPath();
    ctx.arc(128, 128, 124, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = '#0d9488';
    ctx.lineWidth = 4;
    [32, 64, 96, 118].forEach((r) => {
      ctx.beginPath();
      ctx.arc(128, 128, r, 0, Math.PI * 2);
      ctx.stroke();
    });

    ctx.strokeStyle = '#1e293b';
    ctx.lineWidth = 2;
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      ctx.beginPath();
      ctx.moveTo(128 + Math.cos(a) * 20, 128 + Math.sin(a) * 20);
      ctx.lineTo(128 + Math.cos(a) * 120, 128 + Math.sin(a) * 120);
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
  root.name = 'generic_powder_flow_tester_procedural';
  const handles: Instrument3DPartHandle[] = [];

  const bodyWhite = new THREE.MeshStandardMaterial({ color: 0xeaf0f6, roughness: 0.28, metalness: 0.24 });
  const navyMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.42, metalness: 0.34 });
  const slateMat = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.48, metalness: 0.40 });
  const steelMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.14, metalness: 0.92 });
  const tealMat = new THREE.MeshStandardMaterial({ color: 0x0d9488, roughness: 0.28, metalness: 0.22 });
  const cyanMat = new THREE.MeshStandardMaterial({ color: 0x06b6d4, roughness: 0.26, metalness: 0.22 });
  const amberMat = new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.34, metalness: 0.20 });
  const powderMat = new THREE.MeshStandardMaterial({ color: 0xfef3c7, roughness: 0.88, metalness: 0.02 });
  const rubberMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.90 });

  const footH = 0.036;
  const baseH = 0.095;
  const deckY = footH + baseH; // 0.131

  // 1. WEIGHTED BASE FRAME & GRADUATED VERTICAL COLUMN (FIXED)
  const baseGroup = new THREE.Group();
  [
    [-0.25, -0.22],
    [0.25, -0.22],
    [-0.25, 0.22],
    [0.25, 0.22],
  ].forEach(([fx, fz]) => {
    const f = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.044, footH, 14), rubberMat);
    f.position.set(fx, footH / 2, fz);
    baseGroup.add(f);
  });

  const baseSlab = new THREE.Mesh(new THREE.BoxGeometry(0.64, baseH, 0.56), navyMat);
  baseSlab.position.set(0, footH + baseH / 2, 0);
  const deckPlate = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.022, 0.54), bodyWhite);
  deckPlate.position.set(0, deckY + 0.008, 0);
  const tealTrim = new THREE.Mesh(new THREE.BoxGeometry(0.648, 0.018, 0.568), tealMat);
  tealTrim.position.set(0, footH + 0.055, 0);

  // Sturdy rear vertical column with graduation ruler strip
  const colH = 0.82;
  const colFoot = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.055, 0.12), slateMat);
  colFoot.position.set(0, deckY + 0.035, -0.19);
  const column = new THREE.Mesh(new THREE.BoxGeometry(0.058, colH, 0.058), steelMat);
  column.position.set(0, deckY + colH / 2 + 0.01, -0.19);
  const ruler = new THREE.Mesh(new THREE.BoxGeometry(0.018, colH - 0.08, 0.008), navyMat);
  ruler.position.set(0, deckY + colH / 2 + 0.01, -0.158);
  const colCap = new THREE.Mesh(new THREE.BoxGeometry(0.068, 0.026, 0.068), tealMat);
  colCap.position.set(0, deckY + colH + 0.02, -0.19);

  baseGroup.add(baseSlab, deckPlate, tealTrim, colFoot, column, ruler, colCap);
  registerInstrumentPart(root, baseGroup, partsMeta.pft_base_column, handles);

  // 2. CIRCULAR FLOW PLATFORM & POWDER CONE MOUND (+Z)
  const platGroup = new THREE.Group();
  const platY = deckY + 0.036;
  const platZ = 0.04;
  const ped = new THREE.Mesh(new THREE.CylinderGeometry(0.145, 0.160, 0.034, 24), slateMat);
  ped.position.set(0, deckY + 0.026, platZ);
  const disc = new THREE.Mesh(new THREE.CylinderGeometry(0.175, 0.175, 0.016, 28), steelMat);
  disc.position.set(0, platY + 0.016, platZ);
  const dialFace = new THREE.Mesh(
    new THREE.CircleGeometry(0.170, 28),
    new THREE.MeshBasicMaterial({ map: createPlatformDialTexture() })
  );
  dialFace.rotation.x = -Math.PI / 2;
  dialFace.position.set(0, platY + 0.025, platZ);
  const discRim = new THREE.Mesh(new THREE.TorusGeometry(0.175, 0.008, 8, 28), tealMat);
  discRim.rotation.x = Math.PI / 2;
  discRim.position.set(0, platY + 0.022, platZ);

  // Smooth symmetrical ivory powder cone mound
  const coneH = 0.135;
  const cone = new THREE.Mesh(new THREE.ConeGeometry(0.138, coneH, 28), powderMat);
  cone.position.set(0, platY + 0.025 + coneH / 2, platZ);
  const tipCap = new THREE.Mesh(new THREE.SphereGeometry(0.016, 12, 10), powderMat);
  tipCap.scale.set(1.2, 0.7, 1.2);
  tipCap.position.set(0, platY + 0.025 + coneH - 0.008, platZ);

  platGroup.add(ped, disc, dialFace, discRim, cone, tipCap);
  registerInstrumentPart(root, platGroup, partsMeta.pft_platform_cone, handles);

  // 3. STAINLESS FLOW FUNNEL & HEIGHT BRACKET (+Y)
  const funnelGroup = new THREE.Group();
  const funY = 0.68;
  // Bracket clamping to column
  const clamp = new THREE.Mesh(new THREE.BoxGeometry(0.095, 0.072, 0.095), navyMat);
  clamp.position.set(0, funY, -0.19);
  const arm = new THREE.Mesh(new THREE.BoxGeometry(0.046, 0.036, 0.24), slateMat);
  arm.position.set(0, funY, -0.07);
  const knob = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.024, 0.036, 14), tealMat);
  knob.rotation.z = Math.PI / 2;
  knob.position.set(-0.068, funY, -0.19);

  // Mirror-polished stainless conical hopper
  const hopper = new THREE.Mesh(new THREE.CylinderGeometry(0.165, 0.036, 0.24, 28, 1, false), steelMat);
  hopper.position.set(0, funY + 0.02, platZ);
  const hopperRim = new THREE.Mesh(new THREE.TorusGeometry(0.165, 0.009, 8, 28), steelMat);
  hopperRim.rotation.x = Math.PI / 2;
  hopperRim.position.set(0, funY + 0.14, platZ);
  // Powder charge peeking inside top of funnel
  const charge = new THREE.Mesh(new THREE.CylinderGeometry(0.135, 0.08, 0.06, 22), powderMat);
  charge.position.set(0, funY + 0.112, platZ);

  funnelGroup.add(clamp, arm, knob, hopper, hopperRim, charge);
  registerInstrumentPart(root, funnelGroup, partsMeta.pft_stainless_funnel, handles);

  // 4. INTERCHANGEABLE ORIFICE DISC & SLIDING GATE (-X, +Z)
  const orificeGroup = new THREE.Group();
  const nozzle = new THREE.Mesh(new THREE.CylinderGeometry(0.040, 0.024, 0.064, 18), steelMat);
  nozzle.position.set(0, funY - 0.13, platZ);
  const orificeRing = new THREE.Mesh(new THREE.TorusGeometry(0.038, 0.008, 8, 18), cyanMat);
  orificeRing.rotation.x = Math.PI / 2;
  orificeRing.position.set(0, funY - 0.105, platZ);
  // Sliding shutter plate + handle protruding left
  const gatePlate = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.012, 0.068), navyMat);
  gatePlate.position.set(-0.045, funY - 0.164, platZ);
  const gateKnob = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.028, 12), amberMat);
  gateKnob.rotation.z = Math.PI / 2;
  gateKnob.position.set(-0.125, funY - 0.164, platZ);

  orificeGroup.add(nozzle, orificeRing, gatePlate, gateKnob);
  registerInstrumentPart(root, orificeGroup, partsMeta.pft_orifice_gate, handles);

  // 5. HEIGHT GAUGE / DIGITAL ANGLE OF REPOSE INDICATOR (+X, +Y)
  const gaugeGroup = new THREE.Group();
  const gPost = new THREE.Mesh(new THREE.CylinderGeometry(0.010, 0.010, 0.42, 10), steelMat);
  gPost.position.set(0.21, deckY + 0.23, platZ);
  const gSlider = new THREE.Mesh(new THREE.BoxGeometry(0.056, 0.068, 0.048), navyMat);
  gSlider.position.set(0.21, platY + 0.025 + coneH, platZ);
  const gArm = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.014, 0.016), cyanMat);
  gArm.position.set(0.11, platY + 0.025 + coneH, platZ);
  const gBadge = new THREE.Mesh(new THREE.BoxGeometry(0.064, 0.038, 0.012), amberMat);
  gBadge.position.set(0.21, platY + 0.025 + coneH, platZ + 0.028);

  gaugeGroup.add(gPost, gSlider, gArm, gBadge);
  registerInstrumentPart(root, gaugeGroup, partsMeta.pft_angle_gauge, handles);

  // 6. BASE DIGITAL TIMER & FLOW RATE DISPLAY — g/s (+X, +Z)
  const uiGroup = new THREE.Group();
  const scrPivot = new THREE.Group();
  scrPivot.position.set(0, footH + 0.068, 0.292);
  scrPivot.rotation.x = -0.32;
  const bezel = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.135, 0.026), navyMat);
  const lcd = new THREE.Mesh(
    new THREE.PlaneGeometry(0.34, 0.112),
    new THREE.MeshBasicMaterial({ map: createFlowScreenTexture() })
  );
  lcd.position.set(0, 0, 0.015);
  scrPivot.add(bezel, lcd);
  uiGroup.add(scrPivot);
  registerInstrumentPart(root, uiGroup, partsMeta.pft_timer_display, handles);

  root.updateMatrixWorld(true);
  const boundingBox = new THREE.Box3().setFromObject(root);
  const triangleCount = countObjectTriangles(root);

  return { root, parts: handles, source: 'procedural', triangleCount, boundingBox };
}
