import * as THREE from 'three';
import type {
  Instrument3DAssembly,
  Instrument3DCameraPreset,
  Instrument3DPartHandle,
  Instrument3DPartMetadata,
} from '../../types/instrument3DModel';
import { countObjectTriangles, registerInstrumentPart } from '../instrument3DGlbLoader';

export const partsMeta: Record<string, Instrument3DPartMetadata> = {
  vx_weighted_base: {
    id: 'vx_weighted_base',
    nameAr: 'القاعدة الثقيلة وأقدام الشفط المطاطية',
    nameEn: 'Weighted Base & Suction-Cup Feet',
    roleAr:
      'قاعدة معدنية ثقيلة مصبوبة تمنع انزلاق الجهاز أثناء الخلط عالي السرعة، مدعومة بأقدام شفط مطاطية تمتص الاهتزازات وتضم منصة إرساء لحامل الأنابيب.',
    roleEn:
      'Heavy die-cast weighted chassis preventing bench creeping at 3,000 RPM, anchored on vibration-absorbing suction-cup feet with a rack dock.',
    specsAr: 'قاعدة مصبوبة مانعة للانزلاق • 4 أقدام شفط • منصة حامل',
    specsEn: 'Weighted Die-Cast Body • 4 Suction Feet • Side Rack Dock',
    accentHex: '#1E293B',
    explodeOffset: [0, 0, 0],
  },
  vx_eccentric_drive: {
    id: 'vx_eccentric_drive',
    nameAr: 'آلية الكامة اللامركزية وعمود الاهتزاز',
    nameEn: 'Eccentric Cam Drive & Oscillating Shaft',
    roleAr:
      'تحوّل دوران المحرك إلى حركة مدارية لامركزية دقيقة (قطر مدار 4 mm) تنشئ الدوامة داخل الأنبوب لخلط المحاليل والرواسب خلال ثوانٍ.',
    roleEn:
      'Balanced eccentric cam coupling converting motor rotation into a crisp 4 mm orbital motion that drives rapid vortex resuspension.',
    specsAr: 'مدار اهتزاز 4 mm • محامل محكمة • عمود فولاذي متزن',
    specsEn: '4 mm Orbital Throw • Sealed Bearings • Balanced Steel Shaft',
    accentHex: '#64748B',
    explodeOffset: [0, 0.30, 0],
  },
  vx_cup_head: {
    id: 'vx_cup_head',
    nameAr: 'رأس الخلط المطاطي المقعّر لأنبوب مفرد',
    nameEn: 'Standard Cup Head Rubber Pad',
    roleAr:
      'وسادة مطاطية مقعّرة قابلة للفك والتركيب الفوري تحتضن قاع الأنبوب المفرد وتمنع انزلاقه أو انكسار الزجاج أثناء التشغيل باللمس.',
    roleEn:
      'Snap-on molded elastomer cup cradling single test tubes firmly to prevent slipping or glass chipping during touch-mode vortexing.',
    specsAr: 'مطاط مقاوم للمذيبات • تركيب فوري • تصميم مقعّر مانع للانزلاق',
    specsEn: 'Chemical-Resistant Elastomer • Snap-On • Non-Slip Cup',
    accentHex: '#0F172A',
    explodeOffset: [-0.38, 0.44, 0.10],
  },
  vx_multitube_rack: {
    id: 'vx_multitube_rack',
    nameAr: 'حامل الإسفنج متعدد الأنابيب وأنابيب الاختبار',
    nameEn: 'Multi-Tube Foam Rack & Test Tubes',
    roleAr:
      'ملحق متبدّل يحمل حتى عدة أنابيب اختبار معاً في إسفنج عالي الكثافة لإجراء خلط جماعي متكرر في وضع التشغيل المستمر.',
    roleEn:
      'Interchangeable high-density foam insert holding multiple glass test tubes simultaneously for reproducible continuous batch mixing.',
    specsAr: '6 أنابيب زجاجية • إسفنج عالي الكثافة • خلط جماعي متزامن',
    specsEn: '6 Glass Test Tubes • High-Density Foam • Batch Mixing',
    accentHex: '#0D9488',
    explodeOffset: [0.36, 0.42, 0.04],
  },
  vx_speed_controls: {
    id: 'vx_speed_controls',
    nameAr: 'مقبض السرعة ومفتاح اللمس / المستمر',
    nameEn: 'Speed Dial & Touch/Continuous Switch',
    roleAr:
      'واجهة تحكم أمامية مائلة تضم قرص سرعة متغير من 0 إلى 3000 RPM ومفتاح تبديل بين التشغيل الفوري بالضغط (Touch) والتشغيل المستمر.',
    roleEn:
      'Angled front control fascia combining a variable 0–3,000 RPM rotary dial with a crisp toggle between Touch activation and Continuous mode.',
    specsAr: '0–3,000 RPM • وضع Touch / Continuous • ضبط خطي دقيق',
    specsEn: '0–3,000 RPM • Touch / Cont Switch • Smooth Speed Control',
    accentHex: '#06B6D4',
    explodeOffset: [0, 0.06, 0.42],
  },
};

export const cameraPreset: Instrument3DCameraPreset = {
  viewDirection: [1.74, 1.15, 2.9],
  fovDeg: 36,
  targetHeightFill: 0.64,
  usableHeightMarginFactor: 0.94,
  targetWidthFill: 0.85,
};

function createVortexDialTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 176;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#0c1824';
    ctx.fillRect(0, 0, 512, 176);
    ctx.strokeStyle = '#0d9488';
    ctx.lineWidth = 4;
    ctx.strokeRect(8, 8, 496, 160);

    // Rotary scale arc around left dial center
    const cx = 152;
    const cy = 96;
    const r = 56;
    ctx.strokeStyle = '#334155';
    ctx.lineWidth = 8;
    ctx.beginPath();
    ctx.arc(cx, cy, r, Math.PI * 0.78, Math.PI * 2.22);
    ctx.stroke();

    ctx.strokeStyle = '#2dd4bf';
    ctx.lineWidth = 8;
    ctx.beginPath();
    ctx.arc(cx, cy, r, Math.PI * 0.78, Math.PI * 1.72);
    ctx.stroke();

    ctx.fillStyle = '#94a3b8';
    ctx.font = 'bold 16px ui-monospace, monospace';
    ctx.fillText('0', 80, 146);
    ctx.fillText('1500', 132, 32);
    ctx.fillText('3000', 194, 146);

    ctx.fillStyle = '#38bdf8';
    ctx.font = 'bold 20px ui-monospace, monospace';
    ctx.fillText('RPM', 268, 52);

    ctx.fillStyle = '#f8fafc';
    ctx.font = 'bold 18px ui-monospace, monospace';
    ctx.fillText('TOUCH', 280, 96);
    ctx.fillStyle = '#64748b';
    ctx.fillText('OFF', 280, 122);
    ctx.fillStyle = '#2dd4bf';
    ctx.fillText('CONT', 280, 148);

    ctx.fillStyle = '#0f293a';
    ctx.fillRect(386, 46, 98, 92);
    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 2;
    ctx.strokeRect(386, 46, 98, 92);
    ctx.fillStyle = '#38bdf8';
    ctx.font = 'bold 30px ui-monospace, monospace';
    ctx.fillText('2400', 398, 98);
    ctx.fillStyle = '#94a3b8';
    ctx.font = 'bold 13px ui-monospace, monospace';
    ctx.fillText('VORTEX', 406, 124);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  return tex;
}

export function build(): Instrument3DAssembly {
  const root = new THREE.Group();
  root.name = 'generic_vortex_mixer_procedural';
  const handles: Instrument3DPartHandle[] = [];

  const navyMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.42, metalness: 0.34 });
  const slateMat = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.46, metalness: 0.32 });
  const bodyGrayMat = new THREE.MeshStandardMaterial({ color: 0xcbd5e1, roughness: 0.34, metalness: 0.22 });
  const steelMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.16, metalness: 0.9 });
  const tealMat = new THREE.MeshStandardMaterial({ color: 0x0d9488, roughness: 0.3, metalness: 0.22 });
  const cyanMat = new THREE.MeshStandardMaterial({ color: 0x06b6d4, roughness: 0.28, metalness: 0.24 });
  const amberMat = new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.32, metalness: 0.2 });
  const rubberMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.88, metalness: 0.05 });
  const foamMat = new THREE.MeshStandardMaterial({ color: 0x1f2937, roughness: 0.94, metalness: 0.02 });
  const glassMat = new THREE.MeshStandardMaterial({
    color: 0xdbeafe,
    transparent: true,
    opacity: 0.5,
    roughness: 0.08,
    depthWrite: false,
  });
  const liqAqua = new THREE.MeshStandardMaterial({
    color: 0x38bdf8,
    transparent: true,
    opacity: 0.56,
    roughness: 0.12,
    depthWrite: false,
  });
  const liqAmber = new THREE.MeshStandardMaterial({
    color: 0xfbbf24,
    transparent: true,
    opacity: 0.58,
    roughness: 0.12,
    depthWrite: false,
  });
  const liqTeal = new THREE.MeshStandardMaterial({
    color: 0x2dd4bf,
    transparent: true,
    opacity: 0.58,
    roughness: 0.12,
    depthWrite: false,
  });

  const footH = 0.048;
  const mixerX = -0.22;
  const mixerZ = -0.02;
  const dockX = 0.28;
  const dockZ = -0.04;

  // 1. WEIGHTED BASE & SUCTION-CUP FEET (FIXED)
  const baseGroup = new THREE.Group();
  [
    [-0.44, -0.30],
    [0.44, -0.30],
    [-0.44, 0.26],
    [0.44, 0.26],
  ].forEach(([fx, fz]) => {
    const cup = new THREE.Mesh(new THREE.CylinderGeometry(0.052, 0.076, footH, 14), rubberMat);
    cup.position.set(fx, footH / 2, fz);
    baseGroup.add(cup);
  });

  // Heavy shared weighted die-cast platform
  const plinth = new THREE.Mesh(new THREE.BoxGeometry(1.06, 0.12, 0.72), navyMat);
  plinth.position.set(0, footH + 0.06, -0.02);

  const trimBand = new THREE.Mesh(new THREE.BoxGeometry(1.08, 0.024, 0.74), tealMat);
  trimBand.position.set(0, footH + 0.128, -0.02);

  // Vortex motor turret on left side
  const domeLower = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.275, 0.18, 24), bodyGrayMat);
  domeLower.position.set(mixerX, footH + 0.225, mixerZ);
  const domeCollar = new THREE.Mesh(new THREE.CylinderGeometry(0.155, 0.195, 0.06, 20), slateMat);
  domeCollar.position.set(mixerX, footH + 0.34, mixerZ);

  // Side accessory dock pad for multi-tube foam rack on right side
  const dockPad = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.032, 0.36), slateMat);
  dockPad.position.set(dockX, footH + 0.152, dockZ);
  const dockLip = new THREE.Mesh(new THREE.BoxGeometry(0.40, 0.014, 0.34), bodyGrayMat);
  dockLip.position.set(dockX, footH + 0.174, dockZ);

  baseGroup.add(plinth, trimBand, domeLower, domeCollar, dockPad, dockLip);
  registerInstrumentPart(root, baseGroup, partsMeta.vx_weighted_base, handles);

  // 2. ECCENTRIC CAM DRIVE & OSCILLATING SHAFT (+Y)
  const driveGroup = new THREE.Group();
  const bearingSleeve = new THREE.Mesh(new THREE.CylinderGeometry(0.088, 0.094, 0.085, 18), steelMat);
  bearingSleeve.position.set(mixerX, footH + 0.35, mixerZ);

  const camWeight = new THREE.Mesh(new THREE.BoxGeometry(0.15, 0.044, 0.09), steelMat);
  camWeight.position.set(mixerX + 0.028, footH + 0.395, mixerZ);

  const oscShaft = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.032, 0.125, 16), steelMat);
  oscShaft.position.set(mixerX + 0.016, footH + 0.465, mixerZ);
  oscShaft.rotation.z = -0.06;

  const sealRing = new THREE.Mesh(new THREE.TorusGeometry(0.066, 0.013, 8, 20), tealMat);
  sealRing.rotation.x = Math.PI / 2;
  sealRing.position.set(mixerX, footH + 0.388, mixerZ);

  driveGroup.add(bearingSleeve, camWeight, oscShaft, sealRing);
  registerInstrumentPart(root, driveGroup, partsMeta.vx_eccentric_drive, handles);

  // 3. STANDARD CUP HEAD RUBBER PAD (-X, +Y)
  const cupGroup = new THREE.Group();
  const cupProfile = [
    new THREE.Vector2(0.0, 0.0),
    new THREE.Vector2(0.056, 0.0),
    new THREE.Vector2(0.066, 0.045),
    new THREE.Vector2(0.092, 0.096),
    new THREE.Vector2(0.088, 0.118),
    new THREE.Vector2(0.068, 0.118),
    new THREE.Vector2(0.056, 0.062),
    new THREE.Vector2(0.024, 0.046),
    new THREE.Vector2(0.0, 0.046),
  ];
  const cupLathe = new THREE.Mesh(new THREE.LatheGeometry(cupProfile, 22), rubberMat);
  cupLathe.position.set(mixerX + 0.016, footH + 0.51, mixerZ);
  const cupRib = new THREE.Mesh(new THREE.TorusGeometry(0.072, 0.008, 6, 20), tealMat);
  cupRib.rotation.x = Math.PI / 2;
  cupRib.position.set(mixerX + 0.016, footH + 0.562, mixerZ);

  cupGroup.add(cupLathe, cupRib);
  registerInstrumentPart(root, cupGroup, partsMeta.vx_cup_head, handles);

  // 4. MULTI-TUBE FOAM RACK & 6 GLASS TEST TUBES (+X, +Y)
  const rackGroup = new THREE.Group();
  const rkBaseY = footH + 0.182;

  const rackTray = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.036, 0.28), navyMat);
  rackTray.position.set(dockX, rkBaseY + 0.018, dockZ);
  const foamBlock = new THREE.Mesh(new THREE.BoxGeometry(0.33, 0.13, 0.25), foamMat);
  foamBlock.position.set(dockX, rkBaseY + 0.10, dockZ);
  const rackTrim = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.018, 0.26), tealMat);
  rackTrim.position.set(dockX, rkBaseY + 0.168, dockZ);
  rackGroup.add(rackTray, foamBlock, rackTrim);

  const liqs = [liqAqua, liqAmber, liqTeal];
  const caps = [tealMat, amberMat, cyanMat];
  for (let row = 0; row < 2; row++) {
    for (let col = 0; col < 3; col++) {
      const idx = row * 3 + col;
      const tx = dockX - 0.10 + col * 0.10;
      const tz = dockZ - 0.058 + row * 0.116;

      const tube = new THREE.Mesh(new THREE.CylinderGeometry(0.026, 0.026, 0.27, 12), glassMat);
      tube.position.set(tx, rkBaseY + 0.205, tz);
      const liquid = new THREE.Mesh(new THREE.CylinderGeometry(0.021, 0.021, 0.115, 12), liqs[idx % 3]);
      liquid.position.set(tx, rkBaseY + 0.155, tz);
      const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.030, 0.030, 0.028, 12), caps[idx % 3]);
      cap.position.set(tx, rkBaseY + 0.346, tz);
      rackGroup.add(tube, liquid, cap);
    }
  }
  registerInstrumentPart(root, rackGroup, partsMeta.vx_multitube_rack, handles);

  // 5. SPEED DIAL & TOUCH/CONTINUOUS SWITCH (+Z)
  const ctrlGroup = new THREE.Group();
  const ctrlPivot = new THREE.Group();
  ctrlPivot.position.set(0, footH + 0.11, 0.345);
  ctrlPivot.rotation.x = -0.36;

  const fascia = new THREE.Mesh(new THREE.BoxGeometry(0.86, 0.18, 0.042), navyMat);
  const face = new THREE.Mesh(
    new THREE.PlaneGeometry(0.76, 0.145),
    new THREE.MeshBasicMaterial({ map: createVortexDialTexture() })
  );
  face.position.set(0, 0, 0.022);

  // Rotary speed dial knob aligned over dial arc on left
  const knobBody = new THREE.Mesh(new THREE.CylinderGeometry(0.046, 0.054, 0.048, 18), slateMat);
  knobBody.rotation.x = Math.PI / 2;
  knobBody.position.set(-0.155, -0.008, 0.044);
  const knobPtr = new THREE.Mesh(new THREE.BoxGeometry(0.014, 0.034, 0.014), tealMat);
  knobPtr.position.set(-0.142, 0.012, 0.068);
  knobPtr.rotation.z = -0.55;

  // Touch / Off / Continuous toggle switch
  const swCollar = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.026, 0.02, 12), steelMat);
  swCollar.rotation.x = Math.PI / 2;
  swCollar.position.set(0.088, -0.006, 0.032);
  const swBat = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.012, 0.052, 10), tealMat);
  swBat.rotation.x = Math.PI / 2 - 0.38;
  swBat.position.set(0.088, 0.012, 0.054);

  ctrlPivot.add(fascia, face, knobBody, knobPtr, swCollar, swBat);
  ctrlGroup.add(ctrlPivot);
  registerInstrumentPart(root, ctrlGroup, partsMeta.vx_speed_controls, handles);

  root.updateMatrixWorld(true);
  const boundingBox = new THREE.Box3().setFromObject(root);
  const triangleCount = countObjectTriangles(root);

  return { root, parts: handles, source: 'procedural', triangleCount, boundingBox };
}
