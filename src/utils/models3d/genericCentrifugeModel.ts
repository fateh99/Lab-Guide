import * as THREE from 'three';
import type {
  Instrument3DAssembly,
  Instrument3DCameraPreset,
  Instrument3DPartHandle,
  Instrument3DPartMetadata,
} from '../../types/instrument3DModel';
import { countObjectTriangles, registerInstrumentPart } from '../instrument3DGlbLoader';

export const partsMeta: Record<string, Instrument3DPartMetadata> = {
  cen_armored_chassis: {
    id: 'cen_armored_chassis',
    nameAr: 'الهيكل الفولاذي الخارجي ومكثف التبريد الخلفي',
    nameEn: 'Armored Chassis & Cooling Condenser',
    roleAr:
      'يوفر درع احتواء فولاذياً معزّزاً يمتص الطاقة عند أي اختلال توازن، مع وحدة تكثيف وتبريد خلفية خالية من مركبات CFC لحفظ العينات عند 4 °C.',
    roleEn:
      'Reinforced containment housing protecting operators alongside a rear CFC-free refrigeration condenser holding samples at sub-ambient 4 °C.',
    specsAr: 'حماية معدنية مدرعة • تبريد -20 إلى +40 °C • كاشف عدم توازن',
    specsEn: 'Armored Safety Shell • -20 to +40 °C • Imbalance Sensor',
    accentHex: '#1E293B',
    explodeOffset: [0, 0, 0],
  },
  cen_motorized_lid: {
    id: 'cen_motorized_lid',
    nameAr: 'الغطاء العلوي المحصّن وقفل الأمان المزدوج',
    nameEn: 'Interlocked Motorized Lid & Latch',
    roleAr:
      'يُغلق حجرة الطرد بقفل كهربائي مزدوج يمنع فتح الغطاء طالما الدوار في حالة حركة ويضم منفذاً لفحص السرعة بالتاكوميتر الضوئي.',
    roleEn:
      'Heavy-duty lid locked by dual motorized latches preventing opening while spinning, with a top viewing port for optical RPM checks.',
    specsAr: 'قفل كهربائي مزدوج • فتح ناعم آلي • نافذة فحص',
    specsEn: 'Dual Interlock Latch • Soft-Close Hinge • Tach Port',
    accentHex: '#0D9488',
    explodeOffset: [0, 0.56, -0.20],
  },
  cen_stainless_bowl: {
    id: 'cen_stainless_bowl',
    nameAr: 'حوض الطرد المبرّد ووشيعة التبريد الحلقية',
    nameEn: 'Refrigerated Stainless Bowl & Evaporator Ring',
    roleAr:
      'حوض من الفولاذ غير القابل للصدأ مقاوم للمواد الكيميائية وسهل التعقيم تحيط به وشيعة تبريد نحاسية لسحب حرارة الاحتكاك الهوائي.',
    roleEn:
      'Seamless chemical-resistant stainless chamber wrapped in a copper evaporator coil maintaining stable temperature at 15,000 RPM.',
    specsAr: 'فولاذ 316 مصقول • وشيعة تبريد حلقية • تصريف تكثّف',
    specsEn: 'Seamless 316 Bowl • Evaporator Coil • Easy Decontam',
    accentHex: '#38BDF8',
    explodeOffset: [-0.40, 0.34, 0.06],
  },
  cen_fixed_rotor: {
    id: 'cen_fixed_rotor',
    nameAr: 'الدوّار الزاوي الثابت وغطاء الهباء الحيوي',
    nameEn: 'Fixed-Angle Rotor & Bio-Safe Aerosol Lid',
    roleAr:
      'دوار من ألمنيوم الطيران المؤكسد يتحمل قوى طرد تتجاوز 21,000 ×g مع غطاء إحكام حيوي يمنع تسرب الرذاذ أثناء الدوران العالي.',
    roleEn:
      'CNC-machined anodized aerospace-alloy fixed-angle rotor rated > 21,000 ×g with an O-ring-sealed bio-safe aerosol containment lid.',
    specsAr: 'زاوية 45° • ألمنيوم مؤكسد • غطاء مانع للهباء الحيوي',
    specsEn: '45° Fixed Angle • Aerospace Alloy • Aerosol-Tight Lid',
    accentHex: '#64748B',
    explodeOffset: [0, 0.40, 0.28],
  },
  cen_conical_tubes: {
    id: 'cen_conical_tubes',
    nameAr: 'أنابيب الطرد المركزي المخروطية مع المحولات',
    nameEn: 'Conical Tubes & Adapters',
    roleAr:
      'مجموعة أنابيب مخروطية موزعة بتناظر تام حول محور الدوار لفصل الرواسب والبروتينات والخلايا دون أي اهتزاز.',
    roleEn:
      'Symmetrically balanced conical tubes seated inside rotor cavities for rapid pelleting and phase separation with zero vibration.',
    specsAr: '8 أنابيب متناظرة • أغطية محكمة ملونة • محولات سريعة',
    specsEn: '8 Balanced Tubes • Color-Coded Caps • Quick Adapters',
    accentHex: '#06B6D4',
    explodeOffset: [0, 0.70, 0.28],
  },
  cen_motor_panel: {
    id: 'cen_motor_panel',
    nameAr: 'المحرك عديم الفحمات وشاشة التحكم الرقمية',
    nameEn: 'Brushless Drive Motor & Front Control Panel',
    roleAr:
      'يدير المحرك الحثي الهادئ الدوار حتى 15,000 RPM وتعرض الشاشة الأمامية السرعة (RPM) وقوة الطرد (RCF) والحرارة والمؤقت معاً.',
    roleEn:
      'Maintenance-free brushless induction motor paired with the sloped digital console showing live RPM, RCF (×g), temperature, and timer.',
    specsAr: '15,000 RPM / 21,380 ×g • محرك Brushless • شاشة مائلة',
    specsEn: '15,000 RPM / 21,380 ×g • Brushless Drive • Sloped UI',
    accentHex: '#0284C7',
    explodeOffset: [0.34, 0.04, 0.44],
  },
};

export const cameraPreset: Instrument3DCameraPreset = {
  viewDirection: [1.85, 1.18, 2.9],
  fovDeg: 36,
  targetHeightFill: 0.66,
  usableHeightMarginFactor: 0.94,
  targetWidthFill: 0.86,
};

function createCentrifugeScreenTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 176;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#07131e';
    ctx.fillRect(0, 0, 512, 176);
    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 4;
    ctx.strokeRect(8, 8, 496, 160);
    ctx.fillStyle = '#06b6d4';
    ctx.fillRect(18, 18, 10, 140);

    ctx.fillStyle = '#94a3b8';
    ctx.font = 'bold 18px ui-monospace, monospace';
    ctx.fillText('REFRIGERATED CENTRIFUGE', 42, 42);

    ctx.fillStyle = '#f8fafc';
    ctx.font = 'bold 48px ui-monospace, monospace';
    ctx.fillText('15,000', 42, 106);
    ctx.font = 'bold 20px ui-monospace, monospace';
    ctx.fillStyle = '#38bdf8';
    ctx.fillText('RPM', 236, 104);

    ctx.fillStyle = '#2dd4bf';
    ctx.font = 'bold 34px ui-monospace, monospace';
    ctx.fillText('4.0°C', 320, 96);
    ctx.fillStyle = '#fbbf24';
    ctx.font = 'bold 22px ui-monospace, monospace';
    ctx.fillText('10:00', 320, 134);

    ctx.fillStyle = '#cbd5e1';
    ctx.font = '600 18px ui-monospace, monospace';
    ctx.fillText('RCF: 21,380 ×g   •   LID LOCKED', 42, 150);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  return tex;
}

export function build(): Instrument3DAssembly {
  const root = new THREE.Group();
  root.name = 'generic_centrifuge_procedural';
  const handles: Instrument3DPartHandle[] = [];

  const bodyMat = new THREE.MeshStandardMaterial({ color: 0xe6edf4, roughness: 0.34, metalness: 0.14 });
  const navyMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.44, metalness: 0.3 });
  const slateMat = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.46, metalness: 0.36 });
  const steelMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.16, metalness: 0.9 });
  const iceMat = new THREE.MeshStandardMaterial({ color: 0x38bdf8, roughness: 0.28, metalness: 0.26 });
  const tealMat = new THREE.MeshStandardMaterial({ color: 0x0d9488, roughness: 0.3, metalness: 0.24 });
  const amberMat = new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.32, metalness: 0.22 });
  const rubberMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.92 });
  const tubeGlass = new THREE.MeshStandardMaterial({
    color: 0xdbeafe,
    transparent: true,
    opacity: 0.56,
    roughness: 0.1,
  });

  const footH = 0.04;

  // 1. ARMORED CHASSIS & COOLING CONDENSER (FIXED)
  const chassis = new THREE.Group();
  [
    [-0.56, -0.38],
    [0.56, -0.38],
    [-0.56, 0.38],
    [0.56, 0.38],
  ].forEach(([fx, fz]) => {
    const f = new THREE.Mesh(new THREE.CylinderGeometry(0.056, 0.064, footH, 12), rubberMat);
    f.position.set(fx, footH / 2, fz);
    chassis.add(f);
  });

  const mainBox = new THREE.Mesh(new THREE.BoxGeometry(1.36, 0.60, 0.98), bodyMat);
  mainBox.position.set(0, footH + 0.30, -0.04);
  const rearCond = new THREE.Mesh(new THREE.BoxGeometry(1.24, 0.44, 0.14), slateMat);
  rearCond.position.set(0, footH + 0.28, -0.52);
  const coolBand = new THREE.Mesh(new THREE.BoxGeometry(1.38, 0.036, 1.0), iceMat);
  coolBand.position.set(0, footH + 0.58, -0.04);
  const baseSkirt = new THREE.Mesh(new THREE.BoxGeometry(1.36, 0.09, 0.98), navyMat);
  baseSkirt.position.set(0, footH + 0.045, -0.04);

  chassis.add(mainBox, rearCond, coolBand, baseSkirt);
  registerInstrumentPart(root, chassis, partsMeta.cen_armored_chassis, handles);

  // 2. INTERLOCKED MOTORIZED LID & LATCH (+Y, -Z)
  const lidGroup = new THREE.Group();
  const lidSlab = new THREE.Mesh(new THREE.BoxGeometry(1.24, 0.12, 0.86), bodyMat);
  lidSlab.position.set(0, footH + 0.68, -0.06);
  const lidRim = new THREE.Mesh(new THREE.BoxGeometry(1.26, 0.032, 0.88), navyMat);
  lidRim.position.set(0, footH + 0.62, -0.06);
  const lidPort = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.03, 18), iceMat);
  lidPort.position.set(0, footH + 0.742, -0.06);
  const rearHinge = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.10, 0.12), slateMat);
  rearHinge.position.set(0, footH + 0.66, -0.46);
  lidGroup.add(lidSlab, lidRim, lidPort, rearHinge);
  registerInstrumentPart(root, lidGroup, partsMeta.cen_motorized_lid, handles);

  // 3. REFRIGERATED STAINLESS BOWL & EVAPORATOR COIL (-X, +Y)
  const bowlGroup = new THREE.Group();
  const bowlWall = new THREE.Mesh(new THREE.CylinderGeometry(0.38, 0.36, 0.28, 26, 1, true), steelMat);
  bowlWall.position.set(0, footH + 0.44, -0.06);
  const bowlRim = new THREE.Mesh(new THREE.TorusGeometry(0.38, 0.018, 8, 28), steelMat);
  bowlRim.rotation.x = Math.PI / 2;
  bowlRim.position.set(0, footH + 0.58, -0.06);
  const evapRing = new THREE.Mesh(new THREE.TorusGeometry(0.405, 0.016, 8, 28), iceMat);
  evapRing.rotation.x = Math.PI / 2;
  evapRing.position.set(0, footH + 0.46, -0.06);
  bowlGroup.add(bowlWall, bowlRim, evapRing);
  registerInstrumentPart(root, bowlGroup, partsMeta.cen_stainless_bowl, handles);

  // 4. FIXED-ANGLE ROTOR & BIO-SAFE AEROSOL LID (+Y, +Z)
  const rotorGroup = new THREE.Group();
  const rotorCore = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.32, 0.18, 24), navyMat);
  rotorCore.position.set(0, footH + 0.44, -0.06);
  const rotorLid = new THREE.Mesh(new THREE.CylinderGeometry(0.29, 0.29, 0.032, 24), tealMat);
  rotorLid.position.set(0, footH + 0.55, -0.06);
  const lockKnob = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.06, 0.06, 14), steelMat);
  lockKnob.position.set(0, footH + 0.58, -0.06);
  rotorGroup.add(rotorCore, rotorLid, lockKnob);
  registerInstrumentPart(root, rotorGroup, partsMeta.cen_fixed_rotor, handles);

  // 5. 8 SYMMETRICAL CONICAL TUBES & COLORED CAPS (+Y)
  const tubesGroup = new THREE.Group();
  const tBodyGeo = new THREE.CylinderGeometry(0.036, 0.018, 0.18, 12);
  const tCapGeo = new THREE.CylinderGeometry(0.04, 0.04, 0.032, 12);
  const capMats = [tealMat, iceMat, amberMat, tealMat];
  for (let i = 0; i < 8; i++) {
    const a = (i * Math.PI * 2) / 8;
    const pivot = new THREE.Group();
    pivot.position.set(Math.cos(a) * 0.21, footH + 0.46, -0.06 + Math.sin(a) * 0.21);
    pivot.rotation.y = -a;
    pivot.rotation.z = -0.35;
    const tube = new THREE.Mesh(tBodyGeo, tubeGlass);
    const cap = new THREE.Mesh(tCapGeo, capMats[i % capMats.length]);
    cap.position.y = 0.095;
    pivot.add(tube, cap);
    tubesGroup.add(pivot);
  }
  registerInstrumentPart(root, tubesGroup, partsMeta.cen_conical_tubes, handles);

  // 6. BRUSHLESS DRIVE MOTOR & FRONT CONTROL PANEL (+X, +Z)
  const ctrlGroup = new THREE.Group();
  const motor = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.15, 0.20, 18), slateMat);
  motor.position.set(0, footH + 0.22, -0.06);

  const scrPivot = new THREE.Group();
  scrPivot.position.set(0, footH + 0.28, 0.48);
  scrPivot.rotation.x = -0.38;
  const scrFrame = new THREE.Mesh(new THREE.BoxGeometry(1.06, 0.30, 0.05), navyMat);
  const scrFace = new THREE.Mesh(
    new THREE.PlaneGeometry(0.84, 0.22),
    new THREE.MeshBasicMaterial({ map: createCentrifugeScreenTexture() })
  );
  scrFace.position.set(0, 0, 0.028);
  scrPivot.add(scrFrame, scrFace);
  ctrlGroup.add(motor, scrPivot);
  registerInstrumentPart(root, ctrlGroup, partsMeta.cen_motor_panel, handles);

  root.updateMatrixWorld(true);
  const boundingBox = new THREE.Box3().setFromObject(root);
  const triangleCount = countObjectTriangles(root);

  return { root, parts: handles, source: 'procedural', triangleCount, boundingBox };
}
