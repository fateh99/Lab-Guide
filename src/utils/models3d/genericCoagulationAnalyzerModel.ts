import * as THREE from 'three';
import type {
  Instrument3DAssembly,
  Instrument3DCameraPreset,
  Instrument3DPartHandle,
  Instrument3DPartMetadata,
} from '../../types/instrument3DModel';
import { countObjectTriangles, registerInstrumentPart } from '../instrument3DGlbLoader';

export const partsMeta: Record<string, Instrument3DPartMetadata> = {
  coag_housing_base: {
    id: 'coag_housing_base',
    nameAr: 'الهيكل الرئيسي وقاعدة التبريد والتسخين',
    nameEn: 'Main Housing & Thermal Base',
    roleAr:
      'جهاز مكتبي سريري أنيق بإطار أبيض/كحلي ولمسة فيروزية وشريط كهرماني/ذهبي يميّز فحوص البلازما وتخثر الدم (PT / aPTT / INR / D-Dimer).',
    roleEn:
      'Sleek clinical benchtop analyzer housing dual thermal zones—cooled reagent storage and 37 °C reaction wells—for coagulation testing.',
    specsAr: 'هيكل أبيض/كحلي • شريط كهرماني للبلازما • عزل حراري',
    specsEn: 'White/Navy Chassis • Amber Plasma Trim • Dual Thermal',
    accentHex: '#D97706',
    explodeOffset: [0, 0, 0],
  },
  coag_safety_visor: {
    id: 'coag_safety_visor',
    nameAr: 'الواقي الأمامي المفصلي الشفاف',
    nameEn: 'Hinged Translucent Safety Visor',
    roleAr:
      'غطاء أمامي مفصلي شبه شفاف يحمي قرص العينات والكواشف والذراع الروبوتية من الغبار والتبخر أثناء القياس الآلي.',
    roleEn:
      'Hinged translucent acrylic visor shielding the cooled carousel and reaction bay from dust and ambient temperature swings.',
    specsAr: 'واقي أمامي شفاف • مفصلي • أمان تشغيلي',
    specsEn: 'Translucent Acrylic Visor • Hinged Access',
    accentHex: '#38BDF8',
    explodeOffset: [0, 0.0, 0.24],
  },
  coag_cooled_carousel: {
    id: 'coag_cooled_carousel',
    nameAr: 'قرص العينات والكواشف الدوار المبرّد',
    nameEn: 'Cooled Sample & Reagent Carousel',
    roleAr:
      'دوّار حلقي مبرّد يحمل أنابيب بلازما سترات الصوديوم (غطاء أزرق فاتح) وعبوات كواشف PT/aPTT للحفاظ على استقرار عوامل التخثر.',
    roleEn:
      'Chilled rotary carousel organizing light-blue citrate plasma sample tubes and amber PT/aPTT reagent vials at stable temperature.',
    specsAr: 'تبريد مستمر • أنابيب سترات زرقاء • كواشف PT/aPTT',
    specsEn: 'Cooled Rotary Carousel • Citrate Tubes & Reagents',
    accentHex: '#0284C7',
    explodeOffset: [-0.14, 0.04, 0.18],
  },
  coag_heated_probe: {
    id: 'coag_heated_probe',
    nameAr: 'ذراع السحب والمسبار المسخّن مسبقاً',
    nameEn: 'Robotic Arm & Pre-Heated Probe',
    roleAr:
      'ذراع سحب دقيقة مزوّدة بمسبار مسخّن مسبقاً عند 37 °C لضمان عدم تبريد الكاشف عند إضافته إلى البلازما في لحظة بدء زمن التخثر.',
    roleEn:
      'Robotic pipetting arm fitted with a 37 °C pre-heated probe ensuring instant thermal equilibrium at reagent-plasma trigger.',
    specsAr: 'مسبار مسخّن 37 °C • حساس مستوى سائل',
    specsEn: '37 °C Pre-Heated Probe • Liquid-Level Sensing',
    accentHex: '#0D9488',
    explodeOffset: [0, 0.22, 0.0],
  },
  coag_cuvette_shuttle: {
    id: 'coag_cuvette_shuttle',
    nameAr: 'مكوك الكوفيتات وأحواض القراءة عند 37 °C',
    nameEn: 'Disposable Cuvette Shuttle & Incubated Wells',
    roleAr:
      'مكوك خطي ينقل شرائط كوفيتات التخثر الشفافة وحبيبات القياس عبر أحواض التحضين الحرارية عند 37.0 °C نحو منطقة الكشف.',
    roleEn:
      'Linear shuttle guiding transparent disposable cuvette strips through precision 37.0 °C incubation wells toward the clot read zone.',
    specsAr: 'شرائط كوفيتات شفافة • تحضين 37.0 °C',
    specsEn: 'Disposable Cuvette Strips • 37.0 °C Incubated Wells',
    accentHex: '#F59E0B',
    explodeOffset: [0, 0.14, 0.18],
  },
  coag_clot_sensor: {
    id: 'coag_clot_sensor',
    nameAr: 'وحدة الكشف البصري والميكانيكي للتخثر',
    nameEn: 'Optical LED/Photodiode & Mechanical Clot Sensor',
    roleAr:
      'نظام كشف مزدوج يجمع بين قياس العكورة الضوئي (LED/Photodiode) والاستشعار الميكانيكي لحركة الكرة الدقيقة لتحديد لحظة تكوّن الخثرة بدقة.',
    roleEn:
      'Dual optical turbidity (LED/photodiode) and mechanical bead-motion clot sensor accurately detecting fibrin formation onset.',
    specsAr: 'كشف بصري + ميكانيكي • PT / INR / aPTT / D-Dimer',
    specsEn: 'Optical & Mechanical Dual Clot Detection',
    accentHex: '#10B981',
    explodeOffset: [0.14, 0.16, -0.02],
  },
  coag_front_screen: {
    id: 'coag_front_screen',
    nameAr: 'شاشة التحكم الأمامية (PT / INR / aPTT)',
    nameEn: 'Sloped Touchscreen — PT / INR / aPTT',
    roleAr:
      'واجهة لمس أمامية مائلة تعرض منحنى تشكّل الخثرة وقيم PT (ثانية) وINR وaPTT وD-Dimer مباشرةً.',
    roleEn:
      'Sloped front touchscreen charting live fibrin clot formation curves alongside PT, INR, aPTT, and D-Dimer results.',
    specsAr: 'PT 12.1 s • INR 1.02 • aPTT 29.4 s',
    specsEn: 'PT / INR / aPTT • Live Clot Curve Display',
    accentHex: '#06B6D4',
    explodeOffset: [0.14, 0.02, 0.22],
  },
};

export const cameraPreset: Instrument3DCameraPreset = {
  viewDirection: [1.80, 1.15, 2.95],
  fovDeg: 36,
  targetHeightFill: 0.65,
  usableHeightMarginFactor: 0.94,
  targetWidthFill: 0.85,
};

function createCoagScreenTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 240;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#071422';
    ctx.fillRect(0, 0, 512, 240);
    ctx.strokeStyle = '#f59e0b';
    ctx.lineWidth = 5;
    ctx.strokeRect(8, 8, 496, 224);

    ctx.fillStyle = '#fbbf24';
    ctx.font = 'bold 20px ui-monospace, monospace';
    ctx.fillText('COAGULATION • 37.0 °C', 24, 40);

    ctx.fillStyle = '#e0f2fe';
    ctx.font = 'bold 28px ui-monospace, monospace';
    ctx.fillText('PT:   12.1 s', 24, 94);
    ctx.fillText('INR:  1.02', 24, 140);
    ctx.fillText('aPTT: 29.4 s', 24, 186);

    // Sigmoid clot curve on right
    ctx.strokeStyle = '#334155';
    ctx.lineWidth = 3;
    ctx.strokeRect(272, 56, 212, 142);

    ctx.strokeStyle = '#2dd4bf';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(286, 178);
    ctx.lineTo(335, 176);
    ctx.bezierCurveTo(368, 175, 385, 86, 425, 82);
    ctx.lineTo(470, 82);
    ctx.stroke();

    ctx.fillStyle = '#22c55e';
    ctx.font = 'bold 20px ui-monospace, monospace';
    ctx.fillText('● CLOT DETECTED • QC OK', 24, 222);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  return tex;
}

export function build(): Instrument3DAssembly {
  const root = new THREE.Group();
  root.name = 'generic_coagulation_analyzer_procedural';
  const handles: Instrument3DPartHandle[] = [];

  // Shared materials
  const bodyWhite = new THREE.MeshStandardMaterial({
    color: '#eef2f6',
    roughness: 0.4,
    metalness: 0.08,
  });
  const navyShell = new THREE.MeshStandardMaterial({
    color: '#1b2b42',
    roughness: 0.46,
    metalness: 0.25,
  });
  const tealAccent = new THREE.MeshStandardMaterial({
    color: '#0d9488',
    roughness: 0.32,
    metalness: 0.22,
  });
  const amberAccent = new THREE.MeshStandardMaterial({
    color: '#d97706',
    roughness: 0.34,
    metalness: 0.2,
  });
  const citrateBlue = new THREE.MeshStandardMaterial({
    color: '#38bdf8',
    roughness: 0.36,
    metalness: 0.08,
  });
  const steelMat = new THREE.MeshStandardMaterial({
    color: '#c2ccd6',
    roughness: 0.24,
    metalness: 0.85,
  });
  const rubberBlack = new THREE.MeshStandardMaterial({
    color: '#151e29',
    roughness: 0.85,
    metalness: 0.05,
  });
  const visorMat = new THREE.MeshStandardMaterial({
    color: '#cbe7f6',
    transparent: true,
    opacity: 0.28,
    roughness: 0.08,
    metalness: 0.1,
    depthWrite: false,
  });
  const plasmaMat = new THREE.MeshStandardMaterial({
    color: '#f7d577',
    transparent: true,
    opacity: 0.72,
    roughness: 0.2,
    metalness: 0.0,
    depthWrite: false,
  });

  // ── 1) Main Housing & Thermal Base (fixed) ───────────────────────
  const baseGroup = new THREE.Group();
  baseGroup.name = 'coag_housing_base';

  const footGeo = new THREE.CylinderGeometry(0.032, 0.036, 0.02, 14);
  for (const [fx, fz] of [
    [-0.32, -0.22],
    [0.32, -0.22],
    [-0.32, 0.22],
    [0.32, 0.22],
  ]) {
    const foot = new THREE.Mesh(footGeo, rubberBlack);
    foot.position.set(fx, 0.01, fz);
    baseGroup.add(foot);
  }

  const plinth = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.085, 0.56), navyShell);
  plinth.position.set(0, 0.062, 0);
  baseGroup.add(plinth);

  const deck = new THREE.Mesh(new THREE.BoxGeometry(0.74, 0.085, 0.54), bodyWhite);
  deck.position.set(0, 0.145, 0);
  baseGroup.add(deck);

  // Rear cabinet housing electronics & hinge deck
  const rearBox = new THREE.Mesh(new THREE.BoxGeometry(0.74, 0.28, 0.19), bodyWhite);
  rearBox.position.set(0, 0.325, -0.175);
  baseGroup.add(rearBox);

  // Amber/gold plasma accent stripe + teal trim
  const amberBar = new THREE.Mesh(new THREE.BoxGeometry(0.75, 0.018, 0.02), amberAccent);
  amberBar.position.set(0, 0.185, 0.27);
  const topTeal = new THREE.Mesh(new THREE.BoxGeometry(0.745, 0.018, 0.024), tealAccent);
  topTeal.position.set(0, 0.465, -0.10);
  baseGroup.add(amberBar, topTeal);

  registerInstrumentPart(root, baseGroup, partsMeta.coag_housing_base, handles);

  // ── 2) Hinged Translucent Safety Visor (+Z) ──────────────────────
  const visorGroup = new THREE.Group();
  visorGroup.name = 'coag_safety_visor';

  const topPane = new THREE.Mesh(new THREE.BoxGeometry(0.70, 0.016, 0.32), visorMat);
  topPane.position.set(0, 0.44, 0.07);
  const frontPane = new THREE.Mesh(new THREE.BoxGeometry(0.70, 0.22, 0.016), visorMat);
  frontPane.position.set(0, 0.33, 0.24);
  frontPane.rotation.x = -0.22;
  const grabBar = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.016, 0.022), amberAccent);
  grabBar.position.set(0, 0.225, 0.268);
  visorGroup.add(topPane, frontPane, grabBar);

  registerInstrumentPart(root, visorGroup, partsMeta.coag_safety_visor, handles);

  // ── 3) Cooled Sample & Reagent Carousel (-X, +Z) ─────────────────
  const carGroup = new THREE.Group();
  carGroup.name = 'coag_cooled_carousel';

  const carBase = new THREE.Mesh(new THREE.CylinderGeometry(0.155, 0.16, 0.036, 26), navyShell);
  carBase.position.set(-0.16, 0.205, 0.05);
  carGroup.add(carBase);

  const carPlate = new THREE.Mesh(new THREE.CylinderGeometry(0.145, 0.145, 0.016, 26), steelMat);
  carPlate.position.set(-0.16, 0.228, 0.05);
  carGroup.add(carPlate);

  // 8 citrate plasma tubes (light-blue caps) & amber reagent vials around ring
  for (let i = 0; i < 8; i++) {
    const a = (i * Math.PI * 2) / 8;
    const tx = -0.16 + Math.cos(a) * 0.105;
    const tz = 0.05 + Math.sin(a) * 0.105;
    const isReagent = i % 3 === 0;
    const tube = new THREE.Mesh(
      new THREE.CylinderGeometry(isReagent ? 0.018 : 0.013, isReagent ? 0.018 : 0.013, 0.095, 12),
      visorMat
    );
    tube.position.set(tx, 0.275, tz);
    const fill = new THREE.Mesh(
      new THREE.CylinderGeometry(isReagent ? 0.015 : 0.011, isReagent ? 0.015 : 0.011, 0.048, 12),
      plasmaMat
    );
    fill.position.set(tx, 0.254, tz);
    const cap = new THREE.Mesh(
      new THREE.CylinderGeometry(isReagent ? 0.02 : 0.015, isReagent ? 0.02 : 0.015, 0.018, 12),
      isReagent ? amberAccent : citrateBlue
    );
    cap.position.set(tx, 0.326, tz);
    carGroup.add(tube, fill, cap);
  }

  registerInstrumentPart(root, carGroup, partsMeta.coag_cooled_carousel, handles);

  // ── 4) Robotic Arm & Pre-Heated Probe (+Y) ───────────────────────
  const armGroup = new THREE.Group();
  armGroup.name = 'coag_heated_probe';

  const pivot = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.032, 0.18, 16), navyShell);
  pivot.position.set(0.0, 0.29, -0.05);
  armGroup.add(pivot);

  const boom = new THREE.Mesh(new THREE.BoxGeometry(0.046, 0.034, 0.22), bodyWhite);
  boom.position.set(-0.06, 0.378, 0.02);
  boom.rotation.y = 0.45;
  armGroup.add(boom);

  const probe = new THREE.Mesh(new THREE.CylinderGeometry(0.005, 0.004, 0.11, 10), amberAccent);
  probe.position.set(-0.115, 0.32, 0.095);
  armGroup.add(probe);

  registerInstrumentPart(root, armGroup, partsMeta.coag_heated_probe, handles);

  // ── 5) Disposable Cuvette Shuttle & Incubated Wells (+Y, +Z) ─────
  const cuvGroup = new THREE.Group();
  cuvGroup.name = 'coag_cuvette_shuttle';

  const track = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.026, 0.088), steelMat);
  track.position.set(0.14, 0.20, 0.10);
  cuvGroup.add(track);

  // Cuvette strip of 4 clear optical wells
  for (let i = 0; i < 4; i++) {
    const wx = 0.07 + i * 0.048;
    const well = new THREE.Mesh(new THREE.BoxGeometry(0.032, 0.052, 0.036), visorMat);
    well.position.set(wx, 0.236, 0.10);
    const sample = new THREE.Mesh(new THREE.BoxGeometry(0.026, 0.024, 0.028), plasmaMat);
    sample.position.set(wx, 0.224, 0.10);
    cuvGroup.add(well, sample);
  }

  registerInstrumentPart(root, cuvGroup, partsMeta.coag_cuvette_shuttle, handles);

  // ── 6) Optical & Mechanical Clot Sensor (+X, +Y) ─────────────────
  const detGroup = new THREE.Group();
  detGroup.name = 'coag_clot_sensor';

  const detHousing = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.105, 0.12), navyShell);
  detHousing.position.set(0.21, 0.245, -0.02);
  detGroup.add(detHousing);

  const ledLens = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.032, 14), tealAccent);
  ledLens.rotation.x = Math.PI / 2;
  ledLens.position.set(0.17, 0.245, 0.048);
  const mechCoil = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.032, 14), amberAccent);
  mechCoil.rotation.x = Math.PI / 2;
  mechCoil.position.set(0.24, 0.245, 0.048);
  detGroup.add(ledLens, mechCoil);

  registerInstrumentPart(root, detGroup, partsMeta.coag_clot_sensor, handles);

  // ── 7) Sloped Touchscreen — PT / INR / aPTT (+X, +Z) ─────────────
  const uiGroup = new THREE.Group();
  uiGroup.name = 'coag_front_screen';

  const bezel = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.145, 0.032), navyShell);
  bezel.position.set(0.17, 0.155, 0.285);
  bezel.rotation.x = -0.45;
  uiGroup.add(bezel);

  const lcd = new THREE.Mesh(
    new THREE.PlaneGeometry(0.29, 0.118),
    new THREE.MeshBasicMaterial({ map: createCoagScreenTexture() })
  );
  lcd.position.set(0.17, 0.16, 0.303);
  lcd.rotation.x = -0.45;
  uiGroup.add(lcd);

  registerInstrumentPart(root, uiGroup, partsMeta.coag_front_screen, handles);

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
