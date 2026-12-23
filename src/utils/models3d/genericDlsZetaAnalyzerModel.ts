import * as THREE from 'three';
import type {
  Instrument3DAssembly,
  Instrument3DCameraPreset,
  Instrument3DPartHandle,
  Instrument3DPartMetadata,
} from '../../types/instrument3DModel';
import { countObjectTriangles, registerInstrumentPart } from '../instrument3DGlbLoader';

export const partsMeta: Record<string, Instrument3DPartMetadata> = {
  dls_optical_chassis: {
    id: 'dls_optical_chassis',
    nameAr: 'الهيكل البصري الرئيسي وشريط الحالة المضيء',
    nameEn: 'Optical Chassis & Status LED Bar',
    roleAr:
      'هيكل مكتبي منخفض وانسيابي بتصميم عصري معزول عن الاهتزاز، يتوسطه شريط حالة ضوئي فيروزي ناعم يعكس جاهزية التحليل النانوي.',
    roleEn:
      'Sleek low-profile white and navy optical bench housing vibration-damped nanoparticle optics with a soft teal status LED bar.',
    specsAr: 'تصميم عصري مدمج • عزل حراري وبصري • شريط LED فيروزي',
    specsEn: 'Low-Profile Chassis • Status LED Bar • Thermal Isolation',
    accentHex: '#1E293B',
    explodeOffset: [0, 0, 0],
  },
  dls_sample_lid: {
    id: 'dls_sample_lid',
    nameAr: 'الغطاء العلوي لحجرة العينات',
    nameEn: 'Interlocked Sample Compartment Lid',
    roleAr:
      'غطاء علوي داكن مزوّد بقفل أمان ليزري يحجب الضوء المحيط ويكشف حجرة القياس المزدوجة لخلايا DLS وZeta.',
    roleEn:
      'Dark laser-interlocked upper cover sliding open to grant quick ergonomic access to the dual DLS cuvette and Zeta capillary bay.',
    specsAr: 'قفل أمان ليزري • عزل ضوئي كامل • فتح سهل',
    specsEn: 'Laser Interlock Lid • Light-Tight Bay • Smooth Slide',
    accentHex: '#334155',
    explodeOffset: [0, 0.22, 0.08],
  },
  dls_cells_zeta: {
    id: 'dls_cells_zeta',
    nameAr: 'خلية الكوفيت وخلية Zeta الشعرية ذات الأقطاب الذهبية',
    nameEn: 'DLS Cuvette & Folded Capillary Zeta Cell',
    roleAr:
      'خلية قياس DLS شفافة لحساب القطر الهيدروديناميكي (nm/PDI)، وإلى جانبها خلية Zeta مثنية شعرية مزودة بأقطاب ذهبية بارزة لقياس الجهد السطحي (mV).',
    roleEn:
      'Clear square DLS cuvette paired with a signature folded capillary Zeta cell featuring prominent gold-plated side electrodes.',
    specsAr: 'كوفيت 10×10 mm • خلية Zeta شعرية • أقطاب ذهبية',
    specsEn: 'DLS Cuvette • Folded Capillary Cell • Gold Electrodes',
    accentHex: '#F59E0B',
    explodeOffset: [0, 0.08, 0.24],
  },
  dls_laser_attenuator: {
    id: 'dls_laser_attenuator',
    nameAr: 'وحدة ليزر الإثارة ومخفف الشعاع الآلي',
    nameEn: 'Laser Source & Automated Attenuator',
    roleAr:
      'مصدر ليزر مستقر (633 nm) متصل بعجلة تخفيف آلية تضبط شدة الشعاع تلقائياً وفق تركيز الجسيمات النانوية لتفادي تشبّع الكاشف.',
    roleEn:
      'Stabilized 633 nm laser engine coupled to a motorized neutral-density attenuator wheel automatically matching sample scattering intensity.',
    specsAr: 'ليزر 633 nm • مخفف آلي • ثبات حراري عالٍ',
    specsEn: '633 nm Laser • Auto Attenuator Wheel • Beam Shaping',
    accentHex: '#EF4444',
    explodeOffset: [-0.20, 0.14, 0],
  },
  dls_backscatter_detector: {
    id: 'dls_backscatter_detector',
    nameAr: 'مصفوفة العدسات وكاشف التشتت عند 173°/90° ووحدة تطبيق الجهد الكهربائي',
    nameEn: 'Backscatter Optics, APD Detector & Zeta Voltage Module',
    roleAr:
      'بصريات تشتت خلفي غير باضعة (173° NIBS) وكاشف فوتونات APD عالي الحساسية إلى جانب مصدر الجهد الكهربائي المتناوب لقياس Zeta Potential.',
    roleEn:
      'Non-invasive 173° backscatter optics and APD single-photon detector integrated with the programmable Zeta electrophoresis voltage supply.',
    specsAr: 'تشتت خلفي 173°/90° • كاشف APD • ISO 22412 / 13099',
    specsEn: '173°/90° Optics • APD Detector • Zeta Voltage Supply',
    accentHex: '#0D9488',
    explodeOffset: [0.20, 0.14, 0],
  },
};

export const cameraPreset: Instrument3DCameraPreset = {
  viewDirection: [1.78, 0.96, 3.08],
  fovDeg: 36,
  targetHeightFill: 0.61,
  usableHeightMarginFactor: 0.94,
  targetWidthFill: 0.87,
};

export function build(): Instrument3DAssembly {
  const root = new THREE.Group();
  root.name = 'generic_dls_zeta_analyzer_procedural';
  const handles: Instrument3DPartHandle[] = [];

  const bodyWhite = new THREE.MeshStandardMaterial({ color: 0xecf1f7, roughness: 0.26, metalness: 0.24 });
  const silverMat = new THREE.MeshStandardMaterial({ color: 0xdbe3ec, roughness: 0.20, metalness: 0.82 });
  const navyMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.42, metalness: 0.34 });
  const darkLidMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.44, metalness: 0.32 });
  const slateMat = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.46, metalness: 0.40 });
  const tealMat = new THREE.MeshStandardMaterial({ color: 0x0d9488, roughness: 0.28, metalness: 0.22 });
  const goldMat = new THREE.MeshStandardMaterial({ color: 0xfbbf24, roughness: 0.20, metalness: 0.92 });
  const rubberMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.90 });

  // Soft status teal LED bar (mild emissive, NO Bloom)
  const ledBarMat = new THREE.MeshStandardMaterial({
    color: 0x2dd4bf,
    emissive: 0x0d9488,
    emissiveIntensity: 0.72,
    roughness: 0.2,
  });
  const laserMat = new THREE.MeshStandardMaterial({
    color: 0xef4444,
    emissive: 0xdc2626,
    emissiveIntensity: 0.80,
    roughness: 0.25,
  });
  const glassMat = new THREE.MeshStandardMaterial({
    color: 0xdbeafe,
    transparent: true,
    opacity: 0.40,
    roughness: 0.08,
    depthWrite: false,
    side: THREE.DoubleSide,
  });
  const nanoFluidMat = new THREE.MeshStandardMaterial({
    color: 0x38bdf8,
    transparent: true,
    opacity: 0.44,
    roughness: 0.12,
    depthWrite: false,
  });

  const footH = 0.036;
  const baseH = 0.22;
  const deckY = footH + baseH; // 0.256

  // 1. OPTICAL CHASSIS & STATUS LED BAR (FIXED)
  const chassisGroup = new THREE.Group();
  [
    [-0.44, -0.20],
    [0.44, -0.20],
    [-0.44, 0.20],
    [0.44, 0.20],
  ].forEach(([fx, fz]) => {
    const f = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.044, footH, 14), rubberMat);
    f.position.set(fx, footH / 2, fz);
    chassisGroup.add(f);
  });

  const lowerNavy = new THREE.Mesh(new THREE.BoxGeometry(1.02, 0.11, 0.54), navyMat);
  lowerNavy.position.set(0, footH + 0.055, 0);
  const upperShell = new THREE.Mesh(new THREE.BoxGeometry(1.00, 0.12, 0.52), bodyWhite);
  upperShell.position.set(0, footH + 0.165, 0);
  // Soft rounded side shoulder edges
  [-0.50, 0.50].forEach((sx) => {
    const roll = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.52, 16), bodyWhite);
    roll.rotation.x = Math.PI / 2;
    roll.position.set(sx, footH + 0.165, 0);
    chassisGroup.add(roll);
  });
  // Signature soft teal LED status strip along front fascia
  const ledStrip = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.018, 0.016), ledBarMat);
  ledStrip.position.set(0, footH + 0.118, 0.272);
  const frontTrim = new THREE.Mesh(new THREE.BoxGeometry(0.92, 0.048, 0.014), darkLidMat);
  frontTrim.position.set(0, footH + 0.118, 0.264);

  // Recessed central dual-cell measurement bay
  const bayFloor = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.022, 0.26), slateMat);
  bayFloor.position.set(0, deckY + 0.01, -0.02);
  const bayRim = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.016, 0.30), silverMat);
  bayRim.position.set(0, deckY + 0.002, -0.02);

  chassisGroup.add(lowerNavy, upperShell, frontTrim, ledStrip, bayFloor, bayRim);
  registerInstrumentPart(root, chassisGroup, partsMeta.dls_optical_chassis, handles);

  // 2. INTERLOCKED SAMPLE COMPARTMENT LID (+Y, +Z) — hinged slightly open
  const lidGroup = new THREE.Group();
  const hingePivot = new THREE.Group();
  hingePivot.position.set(0, deckY + 0.022, -0.17);
  hingePivot.rotation.x = -0.62;
  const lidPlate = new THREE.Mesh(new THREE.BoxGeometry(0.37, 0.032, 0.30), darkLidMat);
  lidPlate.position.set(0, 0.016, 0.15);
  const lidAccent = new THREE.Mesh(new THREE.BoxGeometry(0.376, 0.012, 0.028), tealMat);
  lidAccent.position.set(0, 0.032, 0.275);
  const lidHandle = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.014, 0.022), silverMat);
  lidHandle.position.set(0, 0.032, 0.295);
  hingePivot.add(lidPlate, lidAccent, lidHandle);
  lidGroup.add(hingePivot);
  registerInstrumentPart(root, lidGroup, partsMeta.dls_sample_lid, handles);

  // 3. DLS CUVETTE & FOLDED CAPILLARY ZETA CELL (+Z)
  const cellsGroup = new THREE.Group();
  const cY = deckY + 0.022;
  // Left: Square transparent DLS cuvette
  const cuvette = new THREE.Mesh(new THREE.BoxGeometry(0.068, 0.145, 0.068), glassMat);
  cuvette.position.set(-0.08, cY + 0.072, -0.02);
  const cuvFluid = new THREE.Mesh(new THREE.BoxGeometry(0.056, 0.095, 0.056), nanoFluidMat);
  cuvFluid.position.set(-0.08, cY + 0.052, -0.02);
  const cuvCap = new THREE.Mesh(new THREE.BoxGeometry(0.072, 0.018, 0.072), tealMat);
  cuvCap.position.set(-0.08, cY + 0.152, -0.02);

  // Right: Folded capillary Zeta cell with prominent gold electrodes
  const zetaBase = new THREE.Mesh(new THREE.BoxGeometry(0.115, 0.12, 0.052), glassMat);
  zetaBase.position.set(0.07, cY + 0.06, -0.02);
  const zetaCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0.03, cY + 0.11, -0.02),
    new THREE.Vector3(0.03, cY + 0.03, -0.02),
    new THREE.Vector3(0.07, cY + 0.016, -0.02),
    new THREE.Vector3(0.11, cY + 0.03, -0.02),
    new THREE.Vector3(0.11, cY + 0.11, -0.02),
  ]);
  const capillary = new THREE.Mesh(new THREE.TubeGeometry(zetaCurve, 24, 0.010, 8, false), nanoFluidMat);
  // Signature twin gold-plated Zeta electrode contacts
  [0.03, 0.11].forEach((ex) => {
    const elec = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.044, 14), goldMat);
    elec.position.set(ex, cY + 0.125, -0.02);
    const collar = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.012, 14), navyMat);
    collar.position.set(ex, cY + 0.105, -0.02);
    cellsGroup.add(elec, collar);
  });

  cellsGroup.add(cuvette, cuvFluid, cuvCap, zetaBase, capillary);
  registerInstrumentPart(root, cellsGroup, partsMeta.dls_cells_zeta, handles);

  // 4. LASER SOURCE & AUTOMATED ATTENUATOR (-X, +Y)
  const laserGroup = new THREE.Group();
  const laserBox = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.11, 0.24), slateMat);
  laserBox.position.set(-0.32, deckY + 0.045, -0.02);
  const laserLens = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.028, 0.055, 16), silverMat);
  laserLens.rotation.z = Math.PI / 2;
  laserLens.position.set(-0.18, deckY + 0.055, -0.02);
  const laserDot = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, 0.012, 14), laserMat);
  laserDot.rotation.z = Math.PI / 2;
  laserDot.position.set(-0.15, deckY + 0.055, -0.02);
  const attenWheel = new THREE.Mesh(new THREE.CylinderGeometry(0.052, 0.052, 0.016, 20), navyMat);
  attenWheel.rotation.z = Math.PI / 2;
  attenWheel.position.set(-0.20, deckY + 0.068, -0.02);

  laserGroup.add(laserBox, laserLens, laserDot, attenWheel);
  registerInstrumentPart(root, laserGroup, partsMeta.dls_laser_attenuator, handles);

  // 5. BACKSCATTER OPTICS, APD DETECTOR & ZETA VOLTAGE MODULE (+X, +Y)
  const detGroup = new THREE.Group();
  const apdHousing = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.11, 0.24), navyMat);
  apdHousing.position.set(0.32, deckY + 0.045, -0.02);
  const apdBarrel = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.036, 0.065, 16), silverMat);
  apdBarrel.rotation.z = Math.PI / 2;
  apdBarrel.position.set(0.18, deckY + 0.055, -0.02);
  const apdRing = new THREE.Mesh(new THREE.TorusGeometry(0.032, 0.006, 8, 16), tealMat);
  apdRing.rotation.y = Math.PI / 2;
  apdRing.position.set(0.148, deckY + 0.055, -0.02);
  // Zeta voltage supply busbar block
  const hvBlock = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.034, 0.09), goldMat);
  hvBlock.position.set(0.32, deckY + 0.112, -0.02);

  detGroup.add(apdHousing, apdBarrel, apdRing, hvBlock);
  registerInstrumentPart(root, detGroup, partsMeta.dls_backscatter_detector, handles);

  root.updateMatrixWorld(true);
  const boundingBox = new THREE.Box3().setFromObject(root);
  const triangleCount = countObjectTriangles(root);

  return { root, parts: handles, source: 'procedural', triangleCount, boundingBox };
}
