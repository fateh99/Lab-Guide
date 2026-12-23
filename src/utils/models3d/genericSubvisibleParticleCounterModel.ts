import * as THREE from 'three';
import type {
  Instrument3DAssembly,
  Instrument3DCameraPreset,
  Instrument3DPartHandle,
  Instrument3DPartMetadata,
} from '../../types/instrument3DModel';
import { countObjectTriangles, registerInstrumentPart } from '../instrument3DGlbLoader';

export const partsMeta: Record<string, Instrument3DPartMetadata> = {
  svpc_chassis_waste: {
    id: 'svpc_chassis_waste',
    nameAr: 'الهيكل الرئيسي ومنصة رفع العينات وزجاجة التصريف',
    nameEn: 'Main Chassis, Lift Platform & Waste Bottle',
    roleAr:
      'هيكل مكتبي مرتب يضم منصة رفع ميكانيكية لحاوية المحلول الحقني وخلفها زجاجة تصريف كهرمانية محكمة الإغلاق.',
    roleEn:
      'Structured benchtop chassis uniting the motorized sample lift platform, precision fluidics bay, and rear amber waste collection bottle.',
    specsAr: 'منصة رفع عينات • زجاجة تصريف كهرمانية • قواعد مطاطية',
    specsEn: 'Sample Lift Platform • Amber Waste Bottle • Benchtop Base',
    accentHex: '#1E293B',
    explodeOffset: [0, 0, 0],
  },
  svpc_syringe_valve: {
    id: 'svpc_syringe_valve',
    nameAr: 'برج المحقنة الزجاجية والصمام الدوّار',
    nameEn: 'Precision Syringe Drive & Rotary Valve',
    roleAr:
      'برج حقن رأسي دقيق مزوّد بمحقنة زجاجية مدرّجة وصمام دوّار متعدد المنافذ لسحب أحجام دقيقة وثابتة (5–10 mL) من المحلول عبر الحساس البصري.',
    roleEn:
      'High-precision vertical syringe drive and multi-port rotary valve pulling repeatable liquid aliquots through the laser sensor cell.',
    specsAr: 'محقنة زجاجية 10 mL • صمام دوّار • دقة سحب ±0.5%',
    specsEn: '10 mL Glass Syringe • Rotary Valve • ±0.5% Volume',
    accentHex: '#0D9488',
    explodeOffset: [-0.20, 0.16, 0],
  },
  svpc_sample_probe: {
    id: 'svpc_sample_probe',
    nameAr: 'كأس/قارورة المحلول ومسبار السحب الفولاذي',
    nameEn: 'Parenteral Vial/Beaker & Sipper Probe',
    roleAr:
      'قارورة/كأس عينة حقنية شفافة موضوعة على منصة الرفع أسفل مسبار سحب فولاذي رفيع (Sipper Probe) يغوص في العينة دون توليد فقاعات.',
    roleEn:
      'Clear parenteral test beaker/vial mounted on the lift stage below a slender stainless sipper probe for low-shear aspiration.',
    specsAr: 'مسبار فولاذي 316L • سحب خالٍ من الفقاعات • USP <788>',
    specsEn: '316L Sipper Probe • Clear Vial/Beaker • USP <788>',
    accentHex: '#38BDF8',
    explodeOffset: [-0.18, 0.02, 0.22],
  },
  svpc_laser_sensor: {
    id: 'svpc_laser_sensor',
    nameAr: 'وحدة الحساس البصري بحجب الضوء وخلية التدفق',
    nameEn: 'Light Obscuration Laser Sensor & Flow Cell',
    roleAr:
      'خلية تدفق كوارتزية دقيقة يعبرها شعاع ليزر أحمر (650/780 nm) لرصد مقدار الظل الناتج عن كل جسيم وتصنيف حجمه بين 1.5 و100 µm.',
    roleEn:
      'Optical light obscuration flow cell traversed by a collimated red laser beam sizing every passing particle from 1.5 to 100 µm.',
    specsAr: 'حجب ضوئي ليزري • نطاق 1.5–100 µm • خلية كوارتزية',
    specsEn: 'Light Obscuration • Red Laser Path • Quartz Flow Cell',
    accentHex: '#EF4444',
    explodeOffset: [0.20, 0.14, 0],
  },
  svpc_status_display: {
    id: 'svpc_status_display',
    nameAr: 'شاشة العرض الأمامية ولوحة الحالة',
    nameEn: 'Front Status Display — ≥10 / ≥25 µm',
    roleAr:
      'شاشة رقمية مائلة تعرض عدد الجسيمات دون المرئية وفق حدود دستور الأدوية (≥10 µm و≥25 µm) مع حالة المطابقة.',
    roleEn:
      'Sloped front touchscreen reporting subvisible particle counts per container at compendial thresholds (≥10 µm and ≥25 µm).',
    specsAr: '≥10 µm / ≥25 µm • USP <788> PASS • توثيق فوري',
    specsEn: '≥10 / ≥25 µm Counts • USP <788> Limits • Status UI',
    accentHex: '#0284C7',
    explodeOffset: [0.14, 0.02, 0.22],
  },
};

export const cameraPreset: Instrument3DCameraPreset = {
  viewDirection: [1.80, 0.90, 3.08],
  fovDeg: 36,
  targetHeightFill: 0.65,
  usableHeightMarginFactor: 0.94,
  targetWidthFill: 0.86,
};

function createSvpcScreenTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 480;
  canvas.height = 240;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#07131e';
    ctx.fillRect(0, 0, 480, 240);
    ctx.strokeStyle = '#0d9488';
    ctx.lineWidth = 5;
    ctx.strokeRect(8, 8, 464, 224);

    ctx.fillStyle = '#0d9488';
    ctx.fillRect(18, 18, 444, 34);
    ctx.fillStyle = '#f8fafc';
    ctx.font = 'bold 16px ui-monospace, monospace';
    ctx.fillText('PARTICLE COUNTER  •  USP <788> HIAC', 28, 41);

    ctx.fillStyle = '#38bdf8';
    ctx.font = 'bold 34px ui-monospace, monospace';
    ctx.fillText('≥10 µm:', 28, 102);
    ctx.fillStyle = '#f8fafc';
    ctx.font = 'bold 42px ui-monospace, monospace';
    ctx.fillText('142 /mL', 202, 104);

    ctx.fillStyle = '#fbbf24';
    ctx.font = 'bold 34px ui-monospace, monospace';
    ctx.fillText('≥25 µm:', 28, 156);
    ctx.fillStyle = '#f8fafc';
    ctx.font = 'bold 42px ui-monospace, monospace';
    ctx.fillText('  8 /mL', 202, 158);

    ctx.fillStyle = '#1e293b';
    ctx.fillRect(28, 178, 424, 38);
    ctx.fillStyle = '#34d399';
    ctx.font = 'bold 20px ui-monospace, monospace';
    ctx.fillText('● PASS  •  5.0 mL  •  3 RUNS', 46, 204);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  return tex;
}

export function build(): Instrument3DAssembly {
  const root = new THREE.Group();
  root.name = 'generic_subvisible_particle_counter_procedural';
  const handles: Instrument3DPartHandle[] = [];

  const bodyWhite = new THREE.MeshStandardMaterial({ color: 0xeaf0f6, roughness: 0.28, metalness: 0.22 });
  const navyMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.42, metalness: 0.34 });
  const slateMat = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.46, metalness: 0.40 });
  const steelMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.16, metalness: 0.92 });
  const tealMat = new THREE.MeshStandardMaterial({ color: 0x0d9488, roughness: 0.28, metalness: 0.22 });
  const cyanMat = new THREE.MeshStandardMaterial({ color: 0x06b6d4, roughness: 0.26, metalness: 0.22 });
  const rubberMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.90 });

  const glassMat = new THREE.MeshStandardMaterial({
    color: 0xdbeafe,
    transparent: true,
    opacity: 0.38,
    roughness: 0.08,
    depthWrite: false,
    side: THREE.DoubleSide,
  });
  const fluidMat = new THREE.MeshStandardMaterial({
    color: 0x7dd3fc,
    transparent: true,
    opacity: 0.46,
    roughness: 0.12,
    depthWrite: false,
  });
  const amberGlassMat = new THREE.MeshStandardMaterial({
    color: 0xb45309,
    transparent: true,
    opacity: 0.72,
    roughness: 0.14,
    depthWrite: false,
  });
  const laserMat = new THREE.MeshStandardMaterial({
    color: 0xef4444,
    emissive: 0xdc2626,
    emissiveIntensity: 0.85,
    roughness: 0.25,
  });
  const laserBeamMat = new THREE.MeshBasicMaterial({
    color: 0xef4444,
    transparent: true,
    opacity: 0.55,
    depthWrite: false,
  });

  const footH = 0.036;
  const baseH = 0.12;
  const deckY = footH + baseH; // 0.156

  // 1. MAIN CHASSIS, LIFT PLATFORM & WASTE BOTTLE (FIXED)
  const baseGroup = new THREE.Group();
  [
    [-0.38, -0.22],
    [0.38, -0.22],
    [-0.38, 0.22],
    [0.38, 0.22],
  ].forEach(([fx, fz]) => {
    const f = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.044, footH, 14), rubberMat);
    f.position.set(fx, footH / 2, fz);
    baseGroup.add(f);
  });

  const mainBase = new THREE.Mesh(new THREE.BoxGeometry(0.92, baseH, 0.56), navyMat);
  mainBase.position.set(0, footH + baseH / 2, 0);
  const deckSlab = new THREE.Mesh(new THREE.BoxGeometry(0.90, 0.024, 0.54), bodyWhite);
  deckSlab.position.set(0, deckY + 0.008, 0);
  const tealStrip = new THREE.Mesh(new THREE.BoxGeometry(0.928, 0.018, 0.568), tealMat);
  tealStrip.position.set(0, footH + 0.044, 0);

  // Left sampler rear tower
  const samplerBack = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.62, 0.16), bodyWhite);
  samplerBack.position.set(-0.22, deckY + 0.32, -0.14);
  const samplerCap = new THREE.Mesh(new THREE.BoxGeometry(0.33, 0.032, 0.17), navyMat);
  samplerCap.position.set(-0.22, deckY + 0.64, -0.14);

  // Sample lift stage plate on front-left
  const liftPed = new THREE.Mesh(new THREE.CylinderGeometry(0.088, 0.098, 0.042, 20), slateMat);
  liftPed.position.set(-0.22, deckY + 0.038, 0.09);
  const liftPad = new THREE.Mesh(new THREE.CylinderGeometry(0.095, 0.095, 0.014, 20), steelMat);
  liftPad.position.set(-0.22, deckY + 0.064, 0.09);

  // Right rear amber waste bottle
  const wasteBody = new THREE.Mesh(new THREE.CylinderGeometry(0.068, 0.070, 0.24, 18), amberGlassMat);
  wasteBody.position.set(0.30, deckY + 0.14, -0.16);
  const wasteNeck = new THREE.Mesh(new THREE.CylinderGeometry(0.026, 0.032, 0.05, 14), amberGlassMat);
  wasteNeck.position.set(0.30, deckY + 0.28, -0.16);
  const wasteCap = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.032, 0.028, 14), tealMat);
  wasteCap.position.set(0.30, deckY + 0.312, -0.16);

  baseGroup.add(mainBase, deckSlab, tealStrip, samplerBack, samplerCap, liftPed, liftPad, wasteBody, wasteNeck, wasteCap);
  registerInstrumentPart(root, baseGroup, partsMeta.svpc_chassis_waste, handles);

  // 2. PRECISION SYRINGE DRIVE & ROTARY VALVE (-X, +Y)
  const syrGroup = new THREE.Group();
  const sX = -0.22;
  const sZ = -0.02;
  const valveBlock = new THREE.Mesh(new THREE.CylinderGeometry(0.046, 0.046, 0.064, 18), navyMat);
  valveBlock.rotation.x = Math.PI / 2;
  valveBlock.position.set(sX, deckY + 0.56, sZ);
  const valveHub = new THREE.Mesh(new THREE.CylinderGeometry(0.020, 0.020, 0.078, 12), tealMat);
  valveHub.rotation.x = Math.PI / 2;
  valveHub.position.set(sX, deckY + 0.56, sZ);

  const syrBarrel = new THREE.Mesh(new THREE.CylinderGeometry(0.026, 0.026, 0.28, 18), glassMat);
  syrBarrel.position.set(sX, deckY + 0.40, sZ);
  const syrLiquid = new THREE.Mesh(new THREE.CylinderGeometry(0.021, 0.021, 0.14, 14), fluidMat);
  syrLiquid.position.set(sX, deckY + 0.44, sZ);
  const plungerRod = new THREE.Mesh(new THREE.CylinderGeometry(0.011, 0.011, 0.16, 10), steelMat);
  plungerRod.position.set(sX, deckY + 0.27, sZ);
  const plungerBlock = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.032, 0.064), slateMat);
  plungerBlock.position.set(sX, deckY + 0.21, sZ - 0.02);

  syrGroup.add(valveBlock, valveHub, syrBarrel, syrLiquid, plungerRod, plungerBlock);
  registerInstrumentPart(root, syrGroup, partsMeta.svpc_syringe_valve, handles);

  // 3. PARENTERAL VIAL/BEAKER & SIPPER PROBE (-X, +Z)
  const sampleGroup = new THREE.Group();
  const bY = deckY + 0.072;
  const beaker = new THREE.Mesh(new THREE.CylinderGeometry(0.068, 0.066, 0.16, 20, 1, true), glassMat);
  beaker.position.set(-0.22, bY + 0.08, 0.09);
  const bBottom = new THREE.Mesh(new THREE.CylinderGeometry(0.066, 0.066, 0.008, 20), glassMat);
  bBottom.position.set(-0.22, bY + 0.004, 0.09);
  const bRim = new THREE.Mesh(new THREE.TorusGeometry(0.068, 0.005, 6, 20), glassMat);
  bRim.rotation.x = Math.PI / 2;
  bRim.position.set(-0.22, bY + 0.16, 0.09);
  const liquid = new THREE.Mesh(new THREE.CylinderGeometry(0.060, 0.058, 0.11, 18), fluidMat);
  liquid.position.set(-0.22, bY + 0.062, 0.09);

  // Fine stainless sipper probe descending into beaker
  const probe = new THREE.Mesh(new THREE.CylinderGeometry(0.006, 0.005, 0.34, 8), steelMat);
  probe.position.set(-0.22, bY + 0.24, 0.09);
  const probeArm = new THREE.Mesh(new THREE.BoxGeometry(0.045, 0.026, 0.12), navyMat);
  probeArm.position.set(-0.22, bY + 0.40, 0.04);

  sampleGroup.add(beaker, bBottom, bRim, liquid, probe, probeArm);
  registerInstrumentPart(root, sampleGroup, partsMeta.svpc_sample_probe, handles);

  // 4. LIGHT OBSCURATION LASER SENSOR & FLOW CELL (+X, +Y)
  const sensorGroup = new THREE.Group();
  const sBox = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.24, 0.26), bodyWhite);
  sBox.position.set(0.20, deckY + 0.14, 0.04);
  const sTop = new THREE.Mesh(new THREE.BoxGeometry(0.33, 0.032, 0.27), navyMat);
  sTop.position.set(0.20, deckY + 0.27, 0.04);

  // Exposed optical window & faint red laser beam crossing quartz flow cell
  const cellBox = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.12, 0.08), glassMat);
  cellBox.position.set(0.20, deckY + 0.16, 0.175);
  const laserDiode = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.045, 12), laserMat);
  laserDiode.rotation.z = Math.PI / 2;
  laserDiode.position.set(0.10, deckY + 0.16, 0.175);
  const beam = new THREE.Mesh(new THREE.CylinderGeometry(0.005, 0.005, 0.19, 8), laserBeamMat);
  beam.rotation.z = Math.PI / 2;
  beam.position.set(0.20, deckY + 0.16, 0.175);
  const detCap = new THREE.Mesh(new THREE.CylinderGeometry(0.020, 0.020, 0.045, 12), slateMat);
  detCap.rotation.z = Math.PI / 2;
  detCap.position.set(0.30, deckY + 0.16, 0.175);

  // Fluid line bridging syringe valve to laser flow cell
  const lineCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-0.17, deckY + 0.56, -0.02),
    new THREE.Vector3(-0.02, deckY + 0.44, 0.04),
    new THREE.Vector3(0.06, deckY + 0.24, 0.08),
  ]);
  const line = new THREE.Mesh(new THREE.TubeGeometry(lineCurve, 18, 0.007, 6, false), cyanMat);

  sensorGroup.add(sBox, sTop, cellBox, laserDiode, beam, detCap, line);
  registerInstrumentPart(root, sensorGroup, partsMeta.svpc_laser_sensor, handles);

  // 5. FRONT STATUS DISPLAY — ≥10 / ≥25 µm (+X, +Z)
  const uiGroup = new THREE.Group();
  const scrPivot = new THREE.Group();
  scrPivot.position.set(0.20, footH + 0.095, 0.292);
  scrPivot.rotation.x = -0.26;
  const bezel = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.165, 0.026), navyMat);
  const trim = new THREE.Mesh(new THREE.BoxGeometry(0.388, 0.014, 0.032), tealMat);
  trim.position.set(0, -0.082, 0);
  const lcd = new THREE.Mesh(
    new THREE.PlaneGeometry(0.34, 0.138),
    new THREE.MeshBasicMaterial({ map: createSvpcScreenTexture() })
  );
  lcd.position.set(0, 0.004, 0.015);
  scrPivot.add(bezel, trim, lcd);
  uiGroup.add(scrPivot);
  registerInstrumentPart(root, uiGroup, partsMeta.svpc_status_display, handles);

  root.updateMatrixWorld(true);
  const boundingBox = new THREE.Box3().setFromObject(root);
  const triangleCount = countObjectTriangles(root);

  return { root, parts: handles, source: 'procedural', triangleCount, boundingBox };
}
