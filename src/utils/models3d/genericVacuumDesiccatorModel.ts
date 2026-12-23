import * as THREE from 'three';
import type {
  Instrument3DAssembly,
  Instrument3DCameraPreset,
  Instrument3DPartHandle,
  Instrument3DPartMetadata,
} from '../../types/instrument3DModel';
import { countObjectTriangles, registerInstrumentPart } from '../instrument3DGlbLoader';

export const partsMeta: Record<string, Instrument3DPartMetadata> = {
  vd_lower_vessel: {
    id: 'vd_lower_vessel',
    nameAr: 'جسم المجفف الزجاجي السفلي والشفة المجلّخة',
    nameEn: 'Lower Vacuum Desiccator Vessel & Flange',
    roleAr:
      'وعاء زجاجي سميك من البوروسيليكات بخصر ضيق لحمل الصفيحة الخزفية وحجرة سفلية للمادة المجففة، تعلوه شفة مجلخة عريضة لتحقيق إحكام التفريغ.',
    roleEn:
      'Heavy-walled borosilicate lower chamber pinched at the waist to support the plate above the desiccant well, topped by a wide ground-glass flange.',
    specsAr: 'زجاج بوروسيليكات سميك • خصر داخلي • شفة مجلّخة',
    specsEn: 'Thick Borosilicate • Pinched Waist • Ground Flange',
    accentHex: '#64748B',
    explodeOffset: [0, 0, 0],
  },
  vd_silica_gel: {
    id: 'vd_silica_gel',
    nameAr: 'طبقة المادة المجفّفة (هلام السيليكا)',
    nameEn: 'Silica Gel Desiccant Bed',
    roleAr:
      'حبيبات هلام السيليكا عالية الامتصاص باللون الأزرق الكوبالتي (مع حبيبات مؤشّرة برتقالية) لسحب الرطوبة المتبقية وحفظ العينات جافة تماماً.',
    roleEn:
      'Cobalt-blue moisture-absorbing silica gel granules interspersed with amber indicator beads keeping chamber humidity ultra-low.',
    specsAr: 'هلام سيليكا فعّال • مؤشّر تشبّع لوني • امتصاص سريع',
    specsEn: 'Active Silica Gel • Color Indicator Beads • Dry Well',
    accentHex: '#2563EB',
    explodeOffset: [-0.36, 0.16, 0.22],
  },
  vd_porcelain_plate: {
    id: 'vd_porcelain_plate',
    nameAr: 'الصفيحة الخزفية المثقبة والبوّتقات المرجعية',
    nameEn: 'Perforated Porcelain Plate & Crucibles',
    roleAr:
      'صفيحة خزفية بيضاء مثقّبة تتيح انتقال الرطوبة نحو المادة المجففة بالأسفل وتستقر عليها بواتق العينات الموزونة قبل التحليل الوزني.',
    roleEn:
      'Glazed perforated porcelain deck allowing vapor exchange into the desiccant bed below while holding weighed sample crucibles steady.',
    specsAr: 'خزف أبيض مثقّب • 3 بواتق مرجعية • فتحة رفع مركزية',
    specsEn: 'Perforated Porcelain • 3 Sample Crucibles • Lift Ring',
    accentHex: '#CBD5E1',
    explodeOffset: [0, 0.28, 0],
  },
  vd_domed_lid: {
    id: 'vd_domed_lid',
    nameAr: 'القبة/الغطاء الزجاجي العلوي وحلقة الإحكام',
    nameEn: 'Domed Glass Lid & Vacuum Grease Flange',
    roleAr:
      'قبة زجاجية متينة تقاوم الضغط الخارجي أثناء التفريغ مع طبقة إحكام رقيقة من شحم التفريغ حول الشفة المجلخة لضمان عزل الهواء.',
    roleEn:
      'Thick domed borosilicate cover resisting atmospheric collapse under vacuum, sealed along the ground flange with vacuum grease.',
    specsAr: 'قبة زجاجية معزّزة • حلقة شحم تفريغ • رؤية كاملة',
    specsEn: 'Heavy Glass Dome • Grease Seal Ring • Clear View',
    accentHex: '#38BDF8',
    explodeOffset: [0, 0.56, 0],
  },
  vd_stopcock_valve: {
    id: 'vd_stopcock_valve',
    nameAr: 'محبس التفريغ الزجاجي والصمام الجانبي',
    nameEn: 'Ground-Glass Stopcock Valve & Hose Barb',
    roleAr:
      'محبس تفريغ علوي دوّار بمقبض فيروزي ووصلة خرطوم جانبية للربط بمضخة التفريغ أو معادلة الضغط ببطء لمنع تطاير المساحيق.',
    roleEn:
      'Top ground-glass rotating stopcock with a teal T-handle and ribbed hose barb connecting to a vacuum line for gentle venting.',
    specsAr: 'مقبض فيروزي دوّار • وصلة خرطوم مسننة • معادلة لطيفة',
    specsEn: 'Teal T-Handle • Ribbed Hose Barb • Controlled Vent',
    accentHex: '#0D9488',
    explodeOffset: [0.14, 0.78, 0.16],
  },
};

export const cameraPreset: Instrument3DCameraPreset = {
  viewDirection: [1.72, 1.05, 2.9],
  fovDeg: 36,
  targetHeightFill: 0.66,
  usableHeightMarginFactor: 0.94,
  targetWidthFill: 0.85,
};

export function build(): Instrument3DAssembly {
  const root = new THREE.Group();
  root.name = 'generic_vacuum_desiccator_procedural';
  const handles: Instrument3DPartHandle[] = [];

  const vesselGlass = new THREE.MeshStandardMaterial({
    color: 0xdbeafe,
    transparent: true,
    opacity: 0.36,
    roughness: 0.08,
    metalness: 0.04,
    depthWrite: false,
    side: THREE.DoubleSide,
  });
  const lidGlass = new THREE.MeshStandardMaterial({
    color: 0xe0f2fe,
    transparent: true,
    opacity: 0.38,
    roughness: 0.08,
    metalness: 0.04,
    depthWrite: false,
    side: THREE.DoubleSide,
  });
  const frostedFlange = new THREE.MeshStandardMaterial({
    color: 0xf1f5f9,
    transparent: true,
    opacity: 0.72,
    roughness: 0.78,
    metalness: 0.02,
  });
  const greaseRingMat = new THREE.MeshStandardMaterial({
    color: 0xcbd5e1,
    transparent: true,
    opacity: 0.65,
    roughness: 0.25,
  });
  const porcelainMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.24, metalness: 0.04 });
  const holeMat = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.78, metalness: 0.1 });
  const crucibleMat = new THREE.MeshStandardMaterial({ color: 0xeef2f6, roughness: 0.2, metalness: 0.05 });
  const silicaBlue = new THREE.MeshStandardMaterial({ color: 0x2563eb, roughness: 0.42, metalness: 0.06 });
  const silicaDark = new THREE.MeshStandardMaterial({ color: 0x1d4ed8, roughness: 0.46, metalness: 0.06 });
  const silicaAmber = new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.4, metalness: 0.06 });
  const tealMat = new THREE.MeshStandardMaterial({ color: 0x0d9488, roughness: 0.28, metalness: 0.22 });
  const stopcockGlass = new THREE.MeshStandardMaterial({
    color: 0xe0f2fe,
    transparent: true,
    opacity: 0.66,
    roughness: 0.12,
    depthWrite: false,
  });

  // 1. LOWER VACUUM DESICCATOR VESSEL & WIDE GROUND FLANGE (FIXED)
  const vesselGroup = new THREE.Group();
  const vesselProfile = [
    new THREE.Vector2(0.0, 0.0),
    new THREE.Vector2(0.28, 0.0),
    new THREE.Vector2(0.32, 0.045),
    new THREE.Vector2(0.34, 0.14),
    new THREE.Vector2(0.27, 0.25), // pinched waist ledge supporting porcelain plate
    new THREE.Vector2(0.39, 0.36),
    new THREE.Vector2(0.41, 0.48),
    new THREE.Vector2(0.49, 0.50), // wide ground-glass flange outer rim
    new THREE.Vector2(0.49, 0.525),
    new THREE.Vector2(0.385, 0.525),
  ];
  const vesselMesh = new THREE.Mesh(new THREE.LatheGeometry(vesselProfile, 30), vesselGlass);

  // Thick frosted ground-glass flange ring
  const flangeRim = new THREE.Mesh(new THREE.TorusGeometry(0.445, 0.022, 8, 30), frostedFlange);
  flangeRim.rotation.x = Math.PI / 2;
  flangeRim.position.y = 0.515;

  // Thick solid glass foot puck for crisp grounding illusion at y = 0
  const baseDisc = new THREE.Mesh(new THREE.CylinderGeometry(0.285, 0.275, 0.028, 26), frostedFlange);
  baseDisc.position.y = 0.014;

  vesselGroup.add(vesselMesh, flangeRim, baseDisc);
  registerInstrumentPart(root, vesselGroup, partsMeta.vd_lower_vessel, handles);

  // 2. SILICA GEL DESICCANT BED (-X, +Z)
  const silicaGroup = new THREE.Group();
  const bedBase = new THREE.Mesh(new THREE.CylinderGeometry(0.27, 0.25, 0.088, 22), silicaDark);
  bedBase.position.y = 0.08;
  silicaGroup.add(bedBase);

  const beadGeo = new THREE.OctahedronGeometry(0.036, 0);
  for (let i = 0; i < 18; i++) {
    const angle = (i * Math.PI * 2) / 10 + (i >= 10 ? 0.3 : 0);
    const radius = i < 10 ? 0.195 : i < 16 ? 0.115 : 0.045;
    const isAmber = i % 5 === 0;
    const bead = new THREE.Mesh(beadGeo, isAmber ? silicaAmber : i % 2 === 0 ? silicaBlue : silicaDark);
    bead.position.set(
      Math.cos(angle) * radius,
      0.125 + (i % 3) * 0.014,
      Math.sin(angle) * radius
    );
    bead.rotation.set(i * 0.5, i * 0.8, i * 0.3);
    silicaGroup.add(bead);
  }
  registerInstrumentPart(root, silicaGroup, partsMeta.vd_silica_gel, handles);

  // 3. PERFORATED PORCELAIN PLATE & 3 CRUCIBLES (+Y)
  const plateGroup = new THREE.Group();
  const plateY = 0.295;
  const plateDisc = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.305, 0.028, 26), porcelainMat);
  plateDisc.position.y = plateY;
  plateGroup.add(plateDisc);

  // Center lift hole ring + 8 perimeter perforation dots (lightweight)
  const centerHole = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.032, 0.032, 12), holeMat);
  centerHole.position.y = plateY;
  plateGroup.add(centerHole);
  for (let i = 0; i < 8; i++) {
    const a = (i * Math.PI * 2) / 8;
    const h = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.031, 10), holeMat);
    h.position.set(Math.cos(a) * 0.175, plateY, Math.sin(a) * 0.175);
    plateGroup.add(h);
  }

  // 3 weighed porcelain crucibles with lids sitting neatly on plate
  [
    { x: -0.11, z: -0.07 },
    { x: 0.13, z: -0.04 },
    { x: 0.0, z: 0.13 },
  ].forEach((c, i) => {
    const cup = new THREE.Mesh(new THREE.CylinderGeometry(0.056, 0.036, 0.078, 16), crucibleMat);
    cup.position.set(c.x, plateY + 0.052, c.z);
    const lid = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.014, 16), porcelainMat);
    lid.position.set(c.x, plateY + 0.096, c.z);
    const knob = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.016, 0.018, 10), i === 0 ? tealMat : porcelainMat);
    knob.position.set(c.x, plateY + 0.112, c.z);
    plateGroup.add(cup, lid, knob);
  });
  registerInstrumentPart(root, plateGroup, partsMeta.vd_porcelain_plate, handles);

  // 4. DOMED GLASS LID & VACUUM GREASE FLANGE (+Y higher)
  const lidGroup = new THREE.Group();
  const lidBaseY = 0.525;
  const lidProfile = [
    new THREE.Vector2(0.39, 0.0),
    new THREE.Vector2(0.49, 0.0),
    new THREE.Vector2(0.49, 0.026),
    new THREE.Vector2(0.415, 0.048),
    new THREE.Vector2(0.35, 0.14),
    new THREE.Vector2(0.24, 0.22),
    new THREE.Vector2(0.11, 0.265),
    new THREE.Vector2(0.07, 0.285),
    new THREE.Vector2(0.07, 0.34),
  ];
  const domeMesh = new THREE.Mesh(new THREE.LatheGeometry(lidProfile, 30), lidGlass);
  domeMesh.position.y = lidBaseY;

  const greaseRing = new THREE.Mesh(new THREE.TorusGeometry(0.445, 0.014, 6, 30), greaseRingMat);
  greaseRing.rotation.x = Math.PI / 2;
  greaseRing.position.y = lidBaseY + 0.008;

  const topNeck = new THREE.Mesh(new THREE.CylinderGeometry(0.072, 0.076, 0.068, 18), frostedFlange);
  topNeck.position.y = lidBaseY + 0.335;

  lidGroup.add(domeMesh, greaseRing, topNeck);
  registerInstrumentPart(root, lidGroup, partsMeta.vd_domed_lid, handles);

  // 5. GROUND-GLASS STOPCOCK VALVE & HOSE BARB (+Y, +Z above dome)
  const valveGroup = new THREE.Group();
  const vBaseY = lidBaseY + 0.365;

  const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.052, 0.064, 0.11, 16), stopcockGlass);
  stem.position.y = vBaseY + 0.055;

  // Transverse stopcock barrel + teal rotating T-handle
  const barrel = new THREE.Mesh(new THREE.CylinderGeometry(0.042, 0.042, 0.14, 14), frostedFlange);
  barrel.rotation.z = Math.PI / 2;
  barrel.position.y = vBaseY + 0.135;

  const handleShaft = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.07, 12), tealMat);
  handleShaft.rotation.z = Math.PI / 2;
  handleShaft.position.set(0.095, vBaseY + 0.135, 0);
  const tGrip = new THREE.Mesh(new THREE.BoxGeometry(0.028, 0.11, 0.032), tealMat);
  tGrip.position.set(0.135, vBaseY + 0.135, 0);

  // Horizontal ribbed vacuum hose barb
  const barbStem = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.026, 0.12, 12), stopcockGlass);
  barbStem.rotation.x = Math.PI / 2;
  barbStem.position.set(0, vBaseY + 0.135, 0.095);
  const barbTip = new THREE.Mesh(new THREE.ConeGeometry(0.028, 0.048, 12), stopcockGlass);
  barbTip.rotation.x = Math.PI / 2;
  barbTip.position.set(0, vBaseY + 0.135, 0.16);

  valveGroup.add(stem, barrel, handleShaft, tGrip, barbStem, barbTip);
  registerInstrumentPart(root, valveGroup, partsMeta.vd_stopcock_valve, handles);

  root.updateMatrixWorld(true);
  const boundingBox = new THREE.Box3().setFromObject(root);
  const triangleCount = countObjectTriangles(root);

  return { root, parts: handles, source: 'procedural', triangleCount, boundingBox };
}
