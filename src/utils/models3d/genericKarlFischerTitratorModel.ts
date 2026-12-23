import * as THREE from 'three';
import type {
  Instrument3DAssembly,
  Instrument3DCameraPreset,
  Instrument3DPartHandle,
  Instrument3DPartMetadata,
} from '../../types/instrument3DModel';
import { countObjectTriangles, registerInstrumentPart } from '../instrument3DGlbLoader';
import { createTitratorMaterials, createTitratorScreenTexture } from './TitratorBaseHelper';

export const partsMeta: Record<string, Instrument3DPartMetadata> = {
  kf_main_stirrer: {
    id: 'kf_main_stirrer',
    nameAr: 'الهيكل الرئيسي والمحرّك المغناطيسي المدمج',
    nameEn: 'Main Chassis & Integrated Stirrer',
    roleAr:
      'يوفر قاعدة مكتبية محكمة تضم المحرّك المغناطيسي ووحدة التحكم في معايرة كارل فيشر لتحديد محتوى الماء والرطوبة بدقة ppm أو %.',
    roleEn:
      'Houses the sealed Karl Fischer controller and integrated magnetic stirrer pad driving accurate trace water determination (ppm / %H₂O).',
    specsAr: 'تحكم مغلق ضد الرطوبة • محرك مغناطيسي • دقة µg H₂O',
    specsEn: 'Moisture-Sealed Base • Magnetic Stirrer • Trace H₂O',
    accentHex: '#64748B',
    explodeOffset: [0, 0, 0],
  },
  kf_sealed_vessel: {
    id: 'kf_sealed_vessel',
    nameAr: 'وعاء المعايرة الزجاجي المختوم وحاجز الحقن',
    nameEn: 'Sealed KF Titration Vessel & Septum Port',
    roleAr:
      'وعاء زجاجي مغلق تماماً بغطاء سميك وحلقات إحكام O-ring لمنع دخول رطوبة الهواء الجوي، مع فتحة حقن بحاجز مطاطي (Septum) لإدخال العينات.',
    roleEn:
      'Hermetically sealed borosilicate titration cell fitted with thick elastomer gaskets and a septum injection port blocking ambient humidity.',
    specsAr: 'عزل رطوبة محكم • حاجز حقن Septum • قضيب تحريك PTFE',
    specsEn: 'Hermetic Seal • Septum Port • PTFE Stir Bar',
    accentHex: '#0EA5E9',
    explodeOffset: [0, 0.08, 0.62],
  },
  kf_pt_electrodes: {
    id: 'kf_pt_electrodes',
    nameAr: 'قطب التوليد/الكشف البلاتيني المزدوج وأنبوب الحقن',
    nameEn: 'Generator/Indicator Dual-Pt Electrodes',
    roleAr:
      'يولّد اليود موضعياً (في النمط الكولومتري) أو يرصد أول زيادة طفيفة لليود عند نقطة النهاية عبر سلكَي بلاتين حساسين للجهد.',
    roleEn:
      'Dual platinum pin indicator/generator electrodes sensing the exact stoichiometric endpoint via sharp bivoltammetric voltage drop.',
    specsAr: 'قطب بلاتيني مزدوج • كشف ثنائي الفولت • أنبوب حقن KF',
    specsEn: 'Dual-Pt Electrode • Bivoltammetric End • Anti-Diffusion Tip',
    accentHex: '#F59E0B',
    explodeOffset: [0, 0.56, 0.24],
  },
  kf_drying_tubes: {
    id: 'kf_drying_tubes',
    nameAr: 'أنابيب التجفيف بالمنخل الجزيئي ووحدة تبادل المذيب',
    nameEn: 'Molecular Sieve Drying Tubes & Solvent Exchange',
    roleAr:
      'تملأ بحبيبات المنخل الجزيئي الزرقاء/الكهرمانية لامتصاص الرطوبة من الهواء الداخل إلى وعاء المعايرة وزجاجات الكاشف، مع مضخة تبادل مذيب نظيفة.',
    roleEn:
      'Clear glass desiccant tubes packed with indicating blue/amber molecular sieves drying all venting air, paired with a sealed solvent-exchange pump.',
    specsAr: 'منخل جزيئي مرئي • مؤشر لون رطوبة • تبديل مذيب آلي',
    specsEn: 'Molecular Sieve Tubes • Color Indicator • Solvent Exchange',
    accentHex: '#0284C7',
    explodeOffset: [0, 0.64, -0.06],
  },
  kf_dosing_bottles: {
    id: 'kf_dosing_bottles',
    nameAr: 'وحدة التوزيع الآلية وزجاجات كواشف كارل فيشر',
    nameEn: 'Titrant/Solvent Bottles & Dosing Drive',
    roleAr:
      'تغذي وعاء التفاعل بكاشف كارل فيشر والمذيب الجاف عبر أسطوانة سحاحة دقيقة دون تعرض الكاشف لرطوبة المختبر.',
    roleEn:
      'Supplies anhydrous KF titrant and methanol solvent from dark amber bottles through a precision motorized dosing drive.',
    specsAr: 'زجاجات KF محكمة • سحاحة دقيقة • حماية ضد الرطوبة',
    specsEn: 'Sealed KF Bottles • Motorized Drive • Zero Moisture Ingress',
    accentHex: '#0D9488',
    explodeOffset: [-0.60, 0.40, 0.04],
  },
  kf_touch_display: {
    id: 'kf_touch_display',
    nameAr: 'شاشة التحكم وعرض منحنى الانحراف',
    nameEn: 'Touchscreen & Drift Display',
    roleAr:
      'تعرض نسبة الرطوبة (ppm أو %H₂O) ومعدل الانحراف الخلفي (Drift µg/min) وحالة جاهزية الخلية قبل حقن العينة.',
    roleEn:
      'Reports live water concentration (ppm / %H₂O), background drift rate (µg/min), and conditioning readiness prior to sample injection.',
    specsAr: 'عرض ppm / %H₂O • مراقبة Drift • إيقاف تلقائي',
    specsEn: 'ppm / %H₂O UI • Live Drift Rate • Auto Conditioning',
    accentHex: '#14B8A6',
    explodeOffset: [0.58, 0.12, 0.52],
  },
};

export const cameraPreset: Instrument3DCameraPreset = {
  viewDirection: [1.96, 1.06, 2.98],
  fovDeg: 36,
  targetHeightFill: 0.66,
  usableHeightMarginFactor: 0.94,
  targetWidthFill: 0.86,
};

/**
 * Standalone lazy-loaded procedural 3D model for `generic_karl_fischer_titrator`.
 */
export function build(): Instrument3DAssembly {
  const root = new THREE.Group();
  root.name = 'generic_karl_fischer_titrator_procedural';
  const handles: Instrument3DPartHandle[] = [];
  const mats = createTitratorMaterials();

  const footH = 0.045;
  const deckY = footH + 0.20;

  // 1. MAIN CHASSIS & INTEGRATED STIRRER (FIXED)
  const baseGroup = new THREE.Group();
  const footGeo = new THREE.CylinderGeometry(0.058, 0.066, footH, 12);
  [
    [-0.86, -0.40],
    [0.86, -0.40],
    [-0.86, 0.40],
    [0.86, 0.40],
  ].forEach(([fx, fz]) => {
    const f = new THREE.Mesh(footGeo, mats.rubber);
    f.position.set(fx, footH / 2, fz);
    baseGroup.add(f);
  });
  const plinth = new THREE.Mesh(new THREE.BoxGeometry(1.96, 0.20, 1.04), mats.body);
  plinth.position.set(0, footH + 0.10, 0);
  const rearWall = new THREE.Mesh(new THREE.BoxGeometry(1.90, 0.30, 0.36), mats.navy);
  rearWall.position.set(0, deckY + 0.15, -0.32);
  const stirrerPad = new THREE.Mesh(new THREE.CylinderGeometry(0.27, 0.28, 0.036, 22), mats.slate);
  stirrerPad.position.set(-0.04, deckY + 0.018, 0.14);
  const trimGeo = new THREE.BoxGeometry(0.022, 0.16, 0.94);
  const trimL = new THREE.Mesh(trimGeo, mats.teal);
  trimL.position.set(-0.99, footH + 0.10, 0);
  const trimR = new THREE.Mesh(trimGeo, mats.teal);
  trimR.position.set(0.99, footH + 0.10, 0);
  baseGroup.add(plinth, rearWall, stirrerPad, trimL, trimR);
  registerInstrumentPart(root, baseGroup, partsMeta.kf_main_stirrer, handles);

  // 2. SEALED KF GLASS VESSEL & SEPTUM PORT (+Z)
  const vesGroup = new THREE.Group();
  const cx = -0.04;
  const cz = 0.14;
  const vessel = new THREE.Mesh(new THREE.CylinderGeometry(0.19, 0.175, 0.36, 22), mats.glass);
  vessel.position.set(cx, deckY + 0.22, cz);
  const kfLiquid = new THREE.Mesh(
    new THREE.CylinderGeometry(0.17, 0.165, 0.19, 20),
    new THREE.MeshStandardMaterial({ color: 0xfde68a, transparent: true, opacity: 0.45, roughness: 0.12, depthWrite: false })
  );
  kfLiquid.position.set(cx, deckY + 0.14, cz);
  const thickLid = new THREE.Mesh(new THREE.CylinderGeometry(0.205, 0.205, 0.065, 22), mats.navy);
  thickLid.position.set(cx, deckY + 0.42, cz);
  const septum = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.042, 0.048, 12), mats.amber);
  septum.position.set(cx + 0.09, deckY + 0.465, cz + 0.06);
  const stirBar = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.016, 0.13, 10), new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.3 }));
  stirBar.rotation.z = Math.PI / 2;
  stirBar.position.set(cx, deckY + 0.065, cz);
  vesGroup.add(vessel, kfLiquid, thickLid, septum, stirBar);
  registerInstrumentPart(root, vesGroup, partsMeta.kf_sealed_vessel, handles);

  // 3. DUAL-PT GENERATOR/INDICATOR ELECTRODES (+Y, +Z)
  const elGroup = new THREE.Group();
  const genBody = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.036, 0.34, 14), mats.glass);
  genBody.position.set(cx - 0.06, deckY + 0.40, cz - 0.02);
  const genCap = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.08, 14), mats.teal);
  genCap.position.set(cx - 0.06, deckY + 0.59, cz - 0.02);
  const ptPin1 = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, 0.12, 8), mats.steel);
  ptPin1.position.set(cx - 0.075, deckY + 0.21, cz - 0.02);
  const ptPin2 = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, 0.12, 8), mats.steel);
  ptPin2.position.set(cx - 0.045, deckY + 0.21, cz - 0.02);
  const doseTip = new THREE.Mesh(new THREE.CylinderGeometry(0.01, 0.006, 0.28, 8), mats.steel);
  doseTip.position.set(cx + 0.05, deckY + 0.40, cz - 0.06);
  elGroup.add(genBody, genCap, ptPin1, ptPin2, doseTip);
  registerInstrumentPart(root, elGroup, partsMeta.kf_pt_electrodes, handles);

  // 4. MOLECULAR SIEVE DRYING TUBES & SOLVENT EXCHANGE (+Y)
  const dryGroup = new THREE.Group();
  [-0.08, 0.12].forEach((xOff, i) => {
    const tube = new THREE.Mesh(new THREE.CylinderGeometry(0.052, 0.052, 0.28, 16), mats.glass);
    tube.position.set(cx + xOff, deckY + 0.72, -0.18);
    // Indicating blue & amber molecular sieve desiccant beads fill
    const beads = new THREE.Mesh(
      new THREE.CylinderGeometry(0.04, 0.04, 0.20, 14),
      new THREE.MeshStandardMaterial({ color: i === 0 ? 0x0284c7 : 0xf59e0b, roughness: 0.78 })
    );
    beads.position.set(cx + xOff, deckY + 0.71, -0.18);
    const capT = new THREE.Mesh(new THREE.CylinderGeometry(0.056, 0.056, 0.036, 14), mats.navy);
    capT.position.set(cx + xOff, deckY + 0.87, -0.18);
    dryGroup.add(tube, beads, capT);
  });
  const exchPump = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.16, 0.18), mats.slate);
  exchPump.position.set(cx + 0.02, deckY + 0.46, -0.30);
  dryGroup.add(exchPump);
  registerInstrumentPart(root, dryGroup, partsMeta.kf_drying_tubes, handles);

  // 5. DOSING DRIVE & KF REAGENT BOTTLES (-X, +Y)
  const botGroup = new THREE.Group();
  const drive = new THREE.Mesh(new THREE.BoxGeometry(0.40, 0.50, 0.40), mats.navy);
  drive.position.set(-0.66, deckY + 0.25, -0.02);
  const barrel = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.36, 16), mats.glass);
  barrel.position.set(-0.66, deckY + 0.32, 0.22);
  [-0.78, -0.54].forEach((bx, i) => {
    const b = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.115, 0.34, 16), mats.amberGlass);
    b.position.set(bx, deckY + 0.17, -0.34);
    const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.044, 0.048, 0.048, 12), i === 0 ? mats.teal : mats.blue);
    cap.position.set(bx, deckY + 0.365, -0.34);
    botGroup.add(b, cap);
  });
  botGroup.add(drive, barrel);
  registerInstrumentPart(root, botGroup, partsMeta.kf_dosing_bottles, handles);

  // 6. TOUCHSCREEN & DRIFT DISPLAY (+X, +Z)
  const dispGroup = new THREE.Group();
  const pivot = new THREE.Group();
  pivot.position.set(0.58, deckY + 0.22, 0.22);
  pivot.rotation.x = -0.36;
  const body = new THREE.Mesh(new THREE.BoxGeometry(0.66, 0.34, 0.08), mats.navy);
  const screen = new THREE.Mesh(
    new THREE.PlaneGeometry(0.58, 0.21),
    new THREE.MeshBasicMaterial({
      map: createTitratorScreenTexture({
        title: 'KARL FISCHER • COUL/VOL',
        reading: '0.024 %H₂O',
        subtitle: 'DRIFT: 4.2 µg/min • SEALED',
        accentHex: '#0ea5e9',
        curveType: 'potentiometric',
      }),
    })
  );
  screen.position.z = 0.044;
  pivot.add(body, screen);
  dispGroup.add(pivot);
  registerInstrumentPart(root, dispGroup, partsMeta.kf_touch_display, handles);

  root.updateMatrixWorld(true);
  const boundingBox = new THREE.Box3().setFromObject(root);
  const triangleCount = countObjectTriangles(root);

  return { root, parts: handles, source: 'procedural', triangleCount, boundingBox };
}
