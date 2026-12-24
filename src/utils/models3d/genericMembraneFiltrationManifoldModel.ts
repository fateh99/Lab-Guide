import * as THREE from 'three';
import type {
  Instrument3DAssembly,
  Instrument3DCameraPreset,
  Instrument3DPartHandle,
  Instrument3DPartMetadata,
} from '../../types/instrument3DModel';
import { countObjectTriangles, registerInstrumentPart } from '../instrument3DGlbLoader';

export const partsMeta: Record<string, Instrument3DPartMetadata> = {
  mfm_manifold_bar: {
    id: 'mfm_manifold_bar',
    nameAr: 'جسر التفريغ الثلاثي المصنوع من الفولاذ المقاوم للصدأ وأرجله',
    nameEn: '3-Branch Stainless Manifold Bar & Feet',
    roleAr:
      'جسر ترشيح ميكروبي أفقي بثلاثة فروع مستقلة من الفولاذ المقاوم للصدأ المصقول يتيح ترشيح ثلاث عينات مياه أو أوساط بالتوازي وفق USP <61>/<1231>.',
    roleEn:
      'Horizontal 3-branch polished stainless steel vacuum manifold enabling parallel microbiological water and bioburden testing (USP <61>/<1231>).',
    specsAr: 'فولاذ مقاوم للصدأ 316L • 3 فروع مستقلة • قواعد ملبدة',
    specsEn: '316L Stainless • 3 Branches • Sintered Frit Bases',
    accentHex: '#1E293B',
    explodeOffset: [0, 0, 0],
  },
  mfm_valve_stopcocks: {
    id: 'mfm_valve_stopcocks',
    nameAr: 'الصمامات الثلاثة الفردية ومقابض الإغلاق',
    nameEn: '3 Individual Valve Stopcocks',
    roleAr:
      'ثلاثة صمامات عزل مستقلة بمقابض فيروزية تتيح فتح أو إغلاق التفريغ لكل فرع على حدة أثناء استبدال الأغشية أو غسل الأقماع.',
    roleEn:
      'Three independent teal-handled stopcock valves isolating vacuum flow per branch during sequential membrane transfer and rinsing.',
    specsAr: 'تحكم فردي لكل فرع • مانع لتسرّب الهواء',
    specsEn: 'Per-Branch Vacuum Control • Leak-Tight Seals',
    accentHex: '#0D9488',
    explodeOffset: [-0.14, 0.0, 0.20],
  },
  mfm_membrane_discs: {
    id: 'mfm_membrane_discs',
    nameAr: 'أغشية الترشيح البيضاء المسطّرة 0.45 µm',
    nameEn: 'Three 0.45 µm Gridded Membrane Discs',
    roleAr:
      'ثلاثة أقراص ترشيح غشائية معقمة بمسامية 0.45 µm ومسطّرة بخطوط شبكية لتسهيل احتجاز البكتيريا ونقل الغشاء مباشرة إلى طبق بتري.',
    roleEn:
      'Three sterile 0.45 µm gridded white membrane filter discs retaining microorganisms cleanly for direct colony transfer onto agar plates.',
    specsAr: 'مسامية 0.45 µm • شبكة عدّ رمادية • Ø 47 ملم',
    specsEn: '0.45 µm Pore • Gridded Surface • Ø 47 mm',
    accentHex: '#38BDF8',
    explodeOffset: [0, 0.16, 0.0],
  },
  mfm_filter_funnels: {
    id: 'mfm_filter_funnels',
    nameAr: 'الأقماع العلوية الشفافة المعقمة وأغطيتها',
    nameEn: '3 Transparent Filter Funnels & Lids',
    roleAr:
      'ثلاثة أقماع ترشيح معقمة شفافة ومدرّجة مع أغطية حماية قابلة للإزالة تضمن صبّ العينة دون تلوث خارجي أثناء الترشيح بالتفريغ.',
    roleEn:
      'Three sterile transparent graduated filter funnels capped with protective lids guarding sample volume integrity during vacuum filtration.',
    specsAr: 'أقماع شفافة 100/250 mL • أغطية حماية معقمة',
    specsEn: 'Clear Graduated Funnels • Sterile Protective Lids',
    accentHex: '#06B6D4',
    explodeOffset: [0, 0.30, 0.06],
  },
  mfm_vacuum_pump: {
    id: 'mfm_vacuum_pump',
    nameAr: 'مضخة التفريغ الجافة الخالية من الزيت ومقياس التفريغ',
    nameEn: 'Oil-Free Vacuum Pump & Gauge',
    roleAr:
      'مضخة غشائية جافة خالية من الزيت (Oil-Free) مصممة للمختبرات الميكروبية لمنع انبعاث الأبخرة، مرفقة بمقياس ضغط سالب (bar/kPa).',
    roleEn:
      'Compact oil-free diaphragm vacuum pump eliminating exhaust mist in clean labs, fitted with an analog negative-pressure gauge.',
    specsAr: 'جافة بدون زيت • مقياس تفريغ • ضوضاء منخفضة',
    specsEn: 'Oil-Free Diaphragm • Vacuum Gauge • Cleanroom Safe',
    accentHex: '#0284C7',
    explodeOffset: [0.16, 0.14, -0.02],
  },
  mfm_trap_tubing: {
    id: 'mfm_trap_tubing',
    nameAr: 'دورق احتجاز المرشّح وخرطوم التفريغ السيليكوني',
    nameEn: 'Vacuum Trap Flask & Silicone Tubing',
    roleAr:
      'دورق أمان جانبي لاحتجاز الرشح وحماية مضخة التفريغ من رجوع السوائل، متصل بالمنظومة والمضخة عبر خراطيم سيليكون سميكة الجدار.',
    roleEn:
      'Borosilicate vacuum trap flask capturing filtrate overflow to protect the diaphragm pump, linked via reinforced silicone vacuum hoses.',
    specsAr: 'دورق أمان زجاجي • خرطوم سيليكون سميك الجدار',
    specsEn: 'Overflow Safety Trap • Thick-Wall Silicone Tubing',
    accentHex: '#64748B',
    explodeOffset: [0.16, 0.02, 0.20],
  },
};

export const cameraPreset: Instrument3DCameraPreset = {
  viewDirection: [1.50, 1.05, 3.35],
  fovDeg: 36,
  targetHeightFill: 0.64,
  usableHeightMarginFactor: 0.94,
  targetWidthFill: 0.88,
};

function createGriddedMembraneTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#f8fafc';
    ctx.fillRect(0, 0, 256, 256);
    ctx.strokeStyle = '#94a3b8';
    ctx.lineWidth = 2;
    for (let p = 24; p < 256; p += 26) {
      ctx.beginPath();
      ctx.moveTo(p, 0);
      ctx.lineTo(p, 256);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, p);
      ctx.lineTo(256, p);
      ctx.stroke();
    }
    ctx.strokeStyle = '#64748b';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(128, 128, 120, 0, Math.PI * 2);
    ctx.stroke();
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

function createVacuumGaugeTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 128;
  canvas.height = 128;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#f8fafc';
    ctx.beginPath();
    ctx.arc(64, 64, 60, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#0f172a';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(64, 64, 56, 0, Math.PI * 2);
    ctx.stroke();
    ctx.strokeStyle = '#0d9488';
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.arc(64, 64, 42, Math.PI * 0.8, Math.PI * 2.1);
    ctx.stroke();
    ctx.strokeStyle = '#0f172a';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(64, 64);
    ctx.lineTo(36, 36);
    ctx.stroke();
    ctx.fillStyle = '#0f172a';
    ctx.beginPath();
    ctx.arc(64, 64, 6, 0, Math.PI * 2);
    ctx.fill();
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

export function build(): Instrument3DAssembly {
  const root = new THREE.Group();
  root.name = 'generic_membrane_filtration_manifold_procedural';
  const handles: Instrument3DPartHandle[] = [];

  // Shared materials
  const steelMat = new THREE.MeshStandardMaterial({
    color: '#cbd5e1',
    roughness: 0.22,
    metalness: 0.88,
  });
  const darkSteel = new THREE.MeshStandardMaterial({
    color: '#334155',
    roughness: 0.44,
    metalness: 0.65,
  });
  const bodyWhite = new THREE.MeshStandardMaterial({
    color: '#eef2f6',
    roughness: 0.42,
    metalness: 0.08,
  });
  const navyShell = new THREE.MeshStandardMaterial({
    color: '#1b2b42',
    roughness: 0.46,
    metalness: 0.26,
  });
  const tealAccent = new THREE.MeshStandardMaterial({
    color: '#0d9488',
    roughness: 0.32,
    metalness: 0.22,
  });
  const rubberBlack = new THREE.MeshStandardMaterial({
    color: '#151d28',
    roughness: 0.85,
    metalness: 0.05,
  });
  const clearFunnelMat = new THREE.MeshStandardMaterial({
    color: '#dff4ff',
    transparent: true,
    opacity: 0.32,
    roughness: 0.08,
    metalness: 0.06,
    depthWrite: false,
  });
  const filtrateMat = new THREE.MeshStandardMaterial({
    color: '#7dd3fc',
    transparent: true,
    opacity: 0.48,
    roughness: 0.14,
    metalness: 0.0,
    depthWrite: false,
  });
  const tubeMat = new THREE.MeshStandardMaterial({
    color: '#e2e8f0',
    transparent: true,
    opacity: 0.65,
    roughness: 0.35,
    metalness: 0.0,
    depthWrite: false,
  });

  // Branch X positions on the left-side 3-branch manifold
  const branchXs = [-0.42, -0.22, -0.02];

  // ── 1) 3-Branch Stainless Manifold Bar & Feet (fixed) ────────────
  const barGroup = new THREE.Group();
  barGroup.name = 'mfm_manifold_bar';

  // Rubber-tipped legs grounded at y = 0
  const legGeo = new THREE.CylinderGeometry(0.018, 0.022, 0.095, 14);
  const footGeo = new THREE.CylinderGeometry(0.028, 0.032, 0.02, 14);
  for (const [lx, lz] of [
    [-0.49, -0.10],
    [0.05, -0.10],
    [-0.49, 0.10],
    [0.05, 0.10],
  ]) {
    const leg = new THREE.Mesh(legGeo, steelMat);
    leg.position.set(lx, 0.066, lz);
    barGroup.add(leg);
    const foot = new THREE.Mesh(footGeo, rubberBlack);
    foot.position.set(lx, 0.01, lz);
    barGroup.add(foot);
  }

  // Main horizontal polished stainless vacuum rail
  const rail = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.082, 0.175), steelMat);
  rail.position.set(-0.22, 0.145, 0.0);
  barGroup.add(rail);

  const railSideTrim = new THREE.Mesh(new THREE.BoxGeometry(0.625, 0.012, 0.18), navyShell);
  railSideTrim.position.set(-0.22, 0.108, 0.0);
  barGroup.add(railSideTrim);

  // Hose barb stub exiting right end of rail toward trap flask
  const barb = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.016, 0.055, 12), steelMat);
  barb.rotation.z = Math.PI / 2;
  barb.position.set(0.115, 0.145, 0.0);
  barGroup.add(barb);

  // 3 machined vertical branch risers with sintered frit support disks
  const riserGeo = new THREE.CylinderGeometry(0.026, 0.034, 0.085, 18);
  const holderGeo = new THREE.CylinderGeometry(0.072, 0.058, 0.032, 24);
  const fritGeo = new THREE.CylinderGeometry(0.056, 0.056, 0.01, 22);
  for (const bx of branchXs) {
    const riser = new THREE.Mesh(riserGeo, steelMat);
    riser.position.set(bx, 0.226, 0.0);
    barGroup.add(riser);

    const holder = new THREE.Mesh(holderGeo, darkSteel);
    holder.position.set(bx, 0.278, 0.0);
    barGroup.add(holder);

    const frit = new THREE.Mesh(fritGeo, bodyWhite);
    frit.position.set(bx, 0.296, 0.0);
    barGroup.add(frit);
  }

  registerInstrumentPart(root, barGroup, partsMeta.mfm_manifold_bar, handles);

  // ── 2) 3 Individual Valve Stopcocks (-X, +Z) ─────────────────────
  const valvesGroup = new THREE.Group();
  valvesGroup.name = 'mfm_valve_stopcocks';

  const stemGeo = new THREE.CylinderGeometry(0.016, 0.018, 0.056, 14);
  const handleGeo = new THREE.BoxGeometry(0.078, 0.018, 0.022);
  const capGeo = new THREE.CylinderGeometry(0.012, 0.012, 0.018, 12);
  branchXs.forEach((bx, idx) => {
    const stem = new THREE.Mesh(stemGeo, steelMat);
    stem.rotation.x = Math.PI / 2;
    stem.position.set(bx, 0.145, 0.112);
    valvesGroup.add(stem);

    const tHandle = new THREE.Mesh(handleGeo, tealAccent);
    tHandle.position.set(bx, 0.145, 0.142);
    tHandle.rotation.z = idx === 1 ? Math.PI / 2 : 0.12;
    valvesGroup.add(tHandle);

    const nut = new THREE.Mesh(capGeo, navyShell);
    nut.rotation.x = Math.PI / 2;
    nut.position.set(bx, 0.145, 0.152);
    valvesGroup.add(nut);
  });

  registerInstrumentPart(root, valvesGroup, partsMeta.mfm_valve_stopcocks, handles);

  // ── 3) Three 0.45 µm Gridded Membrane Discs (+Y) ─────────────────
  const discsGroup = new THREE.Group();
  discsGroup.name = 'mfm_membrane_discs';

  const gridTex = createGriddedMembraneTexture();
  const discTopMat = new THREE.MeshStandardMaterial({
    map: gridTex,
    roughness: 0.62,
    metalness: 0.0,
  });
  const discGeo = new THREE.CylinderGeometry(0.054, 0.054, 0.008, 24);
  for (const bx of branchXs) {
    const disc = new THREE.Mesh(discGeo, [bodyWhite, discTopMat, bodyWhite]);
    disc.position.set(bx, 0.308, 0.0);
    discsGroup.add(disc);
  }

  registerInstrumentPart(root, discsGroup, partsMeta.mfm_membrane_discs, handles);

  // ── 4) 3 Transparent Filter Funnels & Lids (+Y, +Z) ──────────────
  const funnelsGroup = new THREE.Group();
  funnelsGroup.name = 'mfm_filter_funnels';

  const funnelPoints = [
    new THREE.Vector2(0.052, 0.0),
    new THREE.Vector2(0.058, 0.025),
    new THREE.Vector2(0.072, 0.21),
    new THREE.Vector2(0.076, 0.222),
    new THREE.Vector2(0.068, 0.222),
  ];
  const funnelGeo = new THREE.LatheGeometry(funnelPoints, 24);
  const collarGeo = new THREE.TorusGeometry(0.064, 0.007, 8, 24);
  const lidGeo = new THREE.CylinderGeometry(0.078, 0.078, 0.016, 24);
  const lidKnobGeo = new THREE.CylinderGeometry(0.016, 0.02, 0.022, 12);

  for (const bx of branchXs) {
    const collar = new THREE.Mesh(collarGeo, tealAccent);
    collar.rotation.x = Math.PI / 2;
    collar.position.set(bx, 0.314, 0.0);
    funnelsGroup.add(collar);

    const funnel = new THREE.Mesh(funnelGeo, clearFunnelMat);
    funnel.position.set(bx, 0.314, 0.0);
    funnelsGroup.add(funnel);

    const lid = new THREE.Mesh(lidGeo, clearFunnelMat);
    lid.position.set(bx, 0.544, 0.0);
    funnelsGroup.add(lid);

    const knob = new THREE.Mesh(lidKnobGeo, navyShell);
    knob.position.set(bx, 0.562, 0.0);
    funnelsGroup.add(knob);
  }

  registerInstrumentPart(root, funnelsGroup, partsMeta.mfm_filter_funnels, handles);

  // ── 5) Oil-Free Vacuum Pump & Gauge (+X, +Y) ─────────────────────
  const pumpGroup = new THREE.Group();
  pumpGroup.name = 'mfm_vacuum_pump';

  // Rubber feet grounded at y = 0
  for (const [px, pz] of [
    [0.34, -0.18],
    [0.50, -0.18],
    [0.34, -0.02],
    [0.50, -0.02],
  ]) {
    const pFoot = new THREE.Mesh(footGeo, rubberBlack);
    pFoot.scale.set(0.75, 1, 0.75);
    pFoot.position.set(px, 0.01, pz);
    pumpGroup.add(pFoot);
  }

  const pumpBase = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.055, 0.24), navyShell);
  pumpBase.position.set(0.42, 0.048, -0.10);
  pumpGroup.add(pumpBase);

  const pumpBody = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.16, 0.21), bodyWhite);
  pumpBody.position.set(0.42, 0.155, -0.10);
  pumpGroup.add(pumpBody);

  // Diaphragm head cap on top
  const pumpHead = new THREE.Mesh(new THREE.CylinderGeometry(0.068, 0.072, 0.06, 20), steelMat);
  pumpHead.position.set(0.42, 0.265, -0.10);
  pumpGroup.add(pumpHead);

  // Analog vacuum gauge mounted on pump head
  const gaugeStem = new THREE.Mesh(new THREE.CylinderGeometry(0.01, 0.01, 0.055, 10), steelMat);
  gaugeStem.position.set(0.42, 0.315, -0.06);
  pumpGroup.add(gaugeStem);

  const gaugeCase = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.022, 20), navyShell);
  gaugeCase.rotation.x = Math.PI / 2;
  gaugeCase.position.set(0.42, 0.358, -0.055);
  pumpGroup.add(gaugeCase);

  const gaugeFace = new THREE.Mesh(
    new THREE.CircleGeometry(0.034, 20),
    new THREE.MeshBasicMaterial({ map: createVacuumGaugeTexture() })
  );
  gaugeFace.position.set(0.42, 0.358, -0.042);
  pumpGroup.add(gaugeFace);

  // Teal power rocker switch
  const pwr = new THREE.Mesh(new THREE.BoxGeometry(0.036, 0.022, 0.016), tealAccent);
  pwr.position.set(0.47, 0.11, 0.01);
  pumpGroup.add(pwr);

  registerInstrumentPart(root, pumpGroup, partsMeta.mfm_vacuum_pump, handles);

  // ── 6) Vacuum Trap Flask & Silicone Tubing (+X, +Z) ──────────────
  const trapGroup = new THREE.Group();
  trapGroup.name = 'mfm_trap_tubing';

  const flaskPts = [
    new THREE.Vector2(0.0, 0.0),
    new THREE.Vector2(0.075, 0.0),
    new THREE.Vector2(0.082, 0.015),
    new THREE.Vector2(0.03, 0.185),
    new THREE.Vector2(0.028, 0.245),
    new THREE.Vector2(0.035, 0.252),
  ];
  const trapFlask = new THREE.Mesh(new THREE.LatheGeometry(flaskPts, 22), clearFunnelMat);
  trapFlask.position.set(0.21, 0.0, 0.10);
  trapGroup.add(trapFlask);

  const filtrate = new THREE.Mesh(new THREE.CylinderGeometry(0.056, 0.073, 0.068, 18), filtrateMat);
  filtrate.position.set(0.21, 0.038, 0.10);
  trapGroup.add(filtrate);

  const stopper = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.025, 0.036, 16), rubberBlack);
  stopper.position.set(0.21, 0.26, 0.10);
  trapGroup.add(stopper);

  // Hose 1: Manifold bar right barb -> Trap flask stopper
  const hose1Curve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0.138, 0.145, 0.0),
    new THREE.Vector3(0.18, 0.22, 0.02),
    new THREE.Vector3(0.20, 0.305, 0.07),
    new THREE.Vector3(0.21, 0.278, 0.10),
  ]);
  trapGroup.add(new THREE.Mesh(new THREE.TubeGeometry(hose1Curve, 22, 0.0085, 8, false), tubeMat));

  // Hose 2: Trap flask side arm -> Oil-free vacuum pump inlet
  const hose2Curve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0.238, 0.205, 0.095),
    new THREE.Vector3(0.30, 0.245, 0.04),
    new THREE.Vector3(0.355, 0.24, -0.055),
    new THREE.Vector3(0.375, 0.255, -0.10),
  ]);
  trapGroup.add(new THREE.Mesh(new THREE.TubeGeometry(hose2Curve, 22, 0.0085, 8, false), tubeMat));

  registerInstrumentPart(root, trapGroup, partsMeta.mfm_trap_tubing, handles);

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
