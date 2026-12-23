import * as THREE from 'three';
import type {
  Instrument3DAssembly,
  Instrument3DCameraPreset,
  Instrument3DPartHandle,
  Instrument3DPartMetadata,
} from '../../types/instrument3DModel';
import { countObjectTriangles, registerInstrumentPart } from '../instrument3DGlbLoader';

export const partsMeta: Record<string, Instrument3DPartMetadata> = {
  turb_optical_housing: {
    id: 'turb_optical_housing',
    nameAr: 'الهيكل الرئيسي وحجرة حجب الضوء',
    nameEn: 'Optical Housing & Light-Trap Base',
    roleAr:
      'يوفر قاعدة بصرية سوداء مطفية ماصة للضوء الشارد مع بئر عينات دائري غائر ومحاذاة دقيقة لمحورَي 0° و90° وفق مواصفة ISO 7027 / EPA 180.1.',
    roleEn:
      'Provides a matte-black stray-light-absorbing optical chamber with a recessed circular sample well and precision orthogonal 0° / 90° beam alignment.',
    specsAr: 'حجرة ضوئية معتمة • مصيدة ضوء داخلية • معيار ISO 7027',
    specsEn: 'Light-Trap Chamber • Stray-Light Baffles • ISO 7027 / EPA 180.1',
    accentHex: '#1E293B',
    explodeOffset: [0, 0, 0],
  },
  turb_light_shield_lid: {
    id: 'turb_light_shield_lid',
    nameAr: 'غطاء بئر العينات المحكم ضد الضوء',
    nameEn: 'Sample Well Light-Shield Lid',
    roleAr:
      'يُغلق بئر العينات بإحكام لمنع تسرب الإضاءة المحيطة إلى كاشف النفلومتر الحساس عند قياس العكارة المنخفضة دون 1 NTU.',
    roleEn:
      'Seals the top sample well against ambient laboratory light intrusion to guarantee accurate ultra-low turbidity measurements below 1 NTU.',
    specsAr: 'إغلاق متدرج محكم • مانع تسرب ضوئي • مقبض سريع',
    specsEn: 'Stepped Light Seal • Ambient Lock • Quick-Lift Handle',
    accentHex: '#0D9488',
    explodeOffset: [0.06, 0.72, 0.24],
  },
  turb_sample_cell: {
    id: 'turb_sample_cell',
    nameAr: 'قارورة العينة الأسطوانية من البوروسيليكات',
    nameEn: 'Cylindrical Borosilicate Sample Cell & Cap',
    roleAr:
      'تحوي العينة المائية داخل زجاج بوروسيليكات فائق النقاء منخفض التشتت مع خط محاذاة يضمن تكرارية القراءة بين العينات.',
    roleEn:
      'Holds the aqueous sample in optical-grade low-scatter borosilicate glass with an indexing mark for repeatable nephelometric readings.',
    specsAr: 'زجاج بوروسيليكات 24 مم • سعة 10–30 mL • غطاء مانع للغبار',
    specsEn: '24 mm Borosilicate • 10–30 mL • Optical Indexing Cap',
    accentHex: '#38BDF8',
    explodeOffset: [0, 0.46, 0],
  },
  turb_light_source: {
    id: 'turb_light_source',
    nameAr: 'وحدة مصدر الضوء والعدسة المجمِّعة (محور 0°)',
    nameEn: 'Tungsten / IR LED Source & Lens Assembly (0° Axis)',
    roleAr:
      'تُصدر حزمة ضوئية متوازية مركّزة عبر عدسة تجميعية على محور 0° لاختراق قارورة العينة نحو مصيدة الضوء المقابلة.',
    roleEn:
      'Projects a tightly collimated light beam through a condensing lens along the 0° axis across the sample vial toward the opposite beam dump.',
    specsAr: 'LED تحت أحمر 860 nm / تنجستن • عدسة مجمِّعة • محور 0°',
    specsEn: '860 nm IR LED / Tungsten • Condensing Lens • 0° Axis',
    accentHex: '#F59E0B',
    explodeOffset: [-0.58, 0.42, -0.02],
  },
  turb_detector_90: {
    id: 'turb_detector_90',
    nameAr: 'كاشف الضوء المشتت عند زاوية 90° والحاجز البصري',
    nameEn: '90° Nephelometric Photodiode Detector & Baffle',
    roleAr:
      'يلتقط الضوء المشتت عمودياً عند زاوية 90° بدقة عالية مع حاجز ضوئي يصفّي الانعكاسات الجانبية ويحوّله إلى إشارة NTU/FNU.',
    roleEn:
      'Captures scattered light perpendicular at 90° through a stray-light aperture baffle and converts optical intensity to NTU/FNU values.',
    specsAr: 'ثنائي ضوئي سيليكوني • زاوية تعامد 90° • حاجز Aperture',
    specsEn: 'Silicon Photodiode • 90° Orthogonal Geometry • Aperture Baffle',
    accentHex: '#14B8A6',
    explodeOffset: [0.56, 0.42, 0.22],
  },
  turb_lcd_keypad: {
    id: 'turb_lcd_keypad',
    nameAr: 'الشاشة الأمامية ولوحة الأزرار',
    nameEn: 'Front LCD Display & Keypad',
    roleAr:
      'تعرض قراءة العكارة المباشرة بوحدة NTU/FNU وحالة المعايرة وتتيح تشغيل أوضاع القياس وتخزين القراءات عبر أزرار محكمة.',
    roleEn:
      'Displays live NTU/FNU readings with calibration status and houses sealed membrane keys for range, blank, and data-logging controls.',
    specsAr: 'نطاق 0.00–4000 NTU/FNU • شاشة مائلة عالية التباين • لوحة IP67',
    specsEn: '0.00–4000 NTU/FNU • Angled High-Contrast LCD • Sealed Keypad',
    accentHex: '#0284C7',
    explodeOffset: [0, -0.02, 0.56],
  },
};

export const cameraPreset: Instrument3DCameraPreset = {
  viewDirection: [1.95, 1.32, 2.75],
  fovDeg: 36,
  targetHeightFill: 0.66,
  usableHeightMarginFactor: 0.94,
  targetWidthFill: 0.86,
};

function createTurbidityScreenTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 192;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#07131e';
    ctx.fillRect(0, 0, 512, 192);
    ctx.strokeStyle = '#14b8a6';
    ctx.lineWidth = 4;
    ctx.strokeRect(8, 8, 496, 176);

    ctx.fillStyle = '#14b8a6';
    ctx.fillRect(20, 22, 10, 148);

    ctx.fillStyle = '#94a3b8';
    ctx.font = 'bold 20px ui-monospace, monospace';
    ctx.fillText('NEPHELOMETER • 90° ISO 7027', 46, 48);

    ctx.fillStyle = '#f8fafc';
    ctx.font = 'bold 58px ui-monospace, monospace';
    ctx.fillText('0.18 NTU', 46, 118);

    ctx.fillStyle = '#38bdf8';
    ctx.font = 'bold 24px ui-monospace, monospace';
    ctx.fillText('FNU', 388, 116);

    ctx.fillStyle = '#cbd5e1';
    ctx.font = '600 18px ui-monospace, monospace';
    ctx.fillText('860 nm IR • CAL OK • AVE 10x', 46, 160);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  return tex;
}

export function build(): Instrument3DAssembly {
  const root = new THREE.Group();
  root.name = 'generic_turbidity_meter_procedural';
  const handles: Instrument3DPartHandle[] = [];

  const bodyMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.36, metalness: 0.14 });
  const navyMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.44, metalness: 0.28 });
  const trapBlackMat = new THREE.MeshStandardMaterial({ color: 0x090d14, roughness: 0.94, metalness: 0.05 });
  const slateMat = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.46, metalness: 0.34 });
  const steelMat = new THREE.MeshStandardMaterial({ color: 0xd4dde8, roughness: 0.2, metalness: 0.88 });
  const tealMat = new THREE.MeshStandardMaterial({ color: 0x0d9488, roughness: 0.3, metalness: 0.22 });
  const amberMat = new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.32, metalness: 0.3 });
  const rubberMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.9 });
  const glassMat = new THREE.MeshStandardMaterial({
    color: 0xdbeafe,
    transparent: true,
    opacity: 0.34,
    roughness: 0.08,
    depthWrite: false,
    side: THREE.DoubleSide,
  });

  const wellX = 0;
  const wellZ = -0.18;
  const opticY = 0.44;

  // 1. OPTICAL HOUSING & LIGHT-TRAP BASE (FIXED)
  const baseGroup = new THREE.Group();
  const footH = 0.04;
  const footGeo = new THREE.CylinderGeometry(0.058, 0.066, footH, 12);
  [
    [-0.56, -0.44],
    [0.56, -0.44],
    [-0.56, 0.40],
    [0.56, 0.40],
  ].forEach(([fx, fz]) => {
    const f = new THREE.Mesh(footGeo, rubberMat);
    f.position.set(fx, footH / 2, fz);
    baseGroup.add(f);
  });

  // Lower main chassis slab
  const lowerSlab = new THREE.Mesh(new THREE.BoxGeometry(1.36, 0.22, 1.08), bodyMat);
  lowerSlab.position.set(0, footH + 0.11, -0.02);

  // Rear dark optical deck rising around the well
  const opticalDeck = new THREE.Mesh(new THREE.BoxGeometry(1.32, 0.30, 0.72), navyMat);
  opticalDeck.position.set(0, footH + 0.37, -0.20);

  // Teal accent shoulder strip
  const accentStrip = new THREE.Mesh(new THREE.BoxGeometry(1.38, 0.036, 1.10), tealMat);
  accentStrip.position.set(0, footH + 0.22, -0.02);

  // Recessed black circular sample well + rim collar
  const wellRing = new THREE.Mesh(new THREE.CylinderGeometry(0.205, 0.22, 0.045, 24), slateMat);
  wellRing.position.set(wellX, footH + 0.54, wellZ);
  const wellCavity = new THREE.Mesh(new THREE.CylinderGeometry(0.165, 0.165, 0.06, 22), trapBlackMat);
  wellCavity.position.set(wellX, footH + 0.525, wellZ);

  // Visible orthogonal 90° beam-guide lines etched on top deck (0° along X, 90° along +Z)
  const beamGuide0 = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.014, 0.024), amberMat);
  beamGuide0.position.set(0, footH + 0.524, wellZ);
  const beamGuide90 = new THREE.Mesh(new THREE.BoxGeometry(0.024, 0.014, 0.30), tealMat);
  beamGuide90.position.set(0, footH + 0.524, wellZ + 0.15);

  // Light-trap beam dump cone at +X opposite 0° source
  const beamDump = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.035, 0.10, 14), trapBlackMat);
  beamDump.rotation.z = Math.PI / 2;
  beamDump.position.set(0.36, opticY, wellZ);

  // Side ventilation grille bars
  const grilleGeo = new THREE.BoxGeometry(0.018, 0.024, 0.42);
  [-0.1, -0.04, 0.02].forEach((gy) => {
    const gL = new THREE.Mesh(grilleGeo, slateMat);
    gL.position.set(-0.68, footH + 0.44 + gy, -0.22);
    const gR = new THREE.Mesh(grilleGeo, slateMat);
    gR.position.set(0.68, footH + 0.44 + gy, -0.22);
    baseGroup.add(gL, gR);
  });

  // Angled bezel cradle supporting front LCD
  const cradle = new THREE.Mesh(new THREE.BoxGeometry(1.16, 0.24, 0.30), navyMat);
  cradle.position.set(0, footH + 0.32, 0.32);
  cradle.rotation.x = -0.46;

  baseGroup.add(lowerSlab, opticalDeck, accentStrip, wellRing, wellCavity, beamGuide0, beamGuide90, beamDump, cradle);
  registerInstrumentPart(root, baseGroup, partsMeta.turb_optical_housing, handles);

  // 2. SAMPLE WELL LIGHT-SHIELD LID (+Y, +Z)
  const lidGroup = new THREE.Group();
  const lidOuter = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.23, 0.07, 24), navyMat);
  lidOuter.position.set(wellX, footH + 0.61, wellZ);
  const lidSkirt = new THREE.Mesh(new THREE.CylinderGeometry(0.185, 0.185, 0.04, 20), trapBlackMat);
  lidSkirt.position.set(wellX, footH + 0.56, wellZ);
  const lidTrim = new THREE.Mesh(new THREE.TorusGeometry(0.20, 0.01, 8, 24), tealMat);
  lidTrim.rotation.x = Math.PI / 2;
  lidTrim.position.set(wellX, footH + 0.645, wellZ);
  const lidHandle = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.055, 0.06), slateMat);
  lidHandle.position.set(wellX, footH + 0.675, wellZ);
  lidGroup.add(lidOuter, lidSkirt, lidTrim, lidHandle);
  registerInstrumentPart(root, lidGroup, partsMeta.turb_light_shield_lid, handles);

  // 3. CYLINDRICAL BOROSILICATE SAMPLE CELL & CAP (+Y)
  const cellGroup = new THREE.Group();
  const cellGlass = new THREE.Mesh(new THREE.CylinderGeometry(0.115, 0.115, 0.36, 22, 1, true), glassMat);
  cellGlass.position.set(wellX, opticY + 0.01, wellZ);
  const cellFloor = new THREE.Mesh(new THREE.CylinderGeometry(0.112, 0.112, 0.018, 20), glassMat);
  cellFloor.position.set(wellX, opticY - 0.16, wellZ);
  const sampleLiquid = new THREE.Mesh(
    new THREE.CylinderGeometry(0.104, 0.104, 0.24, 20),
    new THREE.MeshStandardMaterial({
      color: 0xbae6fd,
      transparent: true,
      opacity: 0.42,
      roughness: 0.14,
      depthWrite: false,
    })
  );
  sampleLiquid.position.set(wellX, opticY - 0.03, wellZ);
  const cellCap = new THREE.Mesh(new THREE.CylinderGeometry(0.122, 0.122, 0.065, 22), rubberMat);
  cellCap.position.set(wellX, opticY + 0.215, wellZ);
  const idxMark = new THREE.Mesh(new THREE.BoxGeometry(0.022, 0.04, 0.016), amberMat);
  idxMark.position.set(0, opticY + 0.15, wellZ + 0.118);
  cellGroup.add(cellGlass, cellFloor, sampleLiquid, cellCap, idxMark);
  registerInstrumentPart(root, cellGroup, partsMeta.turb_sample_cell, handles);

  // 4. 0° LIGHT SOURCE & CONDENSING LENS ASSEMBLY (-X, +Y)
  const srcGroup = new THREE.Group();
  const srcBlock = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.20, 0.22), slateMat);
  srcBlock.position.set(-0.46, opticY, wellZ);
  const srcHeatsink = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.18, 0.20), amberMat);
  srcHeatsink.position.set(-0.58, opticY, wellZ);
  const lensTube = new THREE.Mesh(new THREE.CylinderGeometry(0.062, 0.068, 0.14, 18), steelMat);
  lensTube.rotation.z = Math.PI / 2;
  lensTube.position.set(-0.29, opticY, wellZ);
  const lensGlass = new THREE.Mesh(
    new THREE.CylinderGeometry(0.052, 0.052, 0.024, 18),
    new THREE.MeshStandardMaterial({
      color: 0xfde68a,
      emissive: 0xf59e0b,
      emissiveIntensity: 0.45,
      transparent: true,
      opacity: 0.85,
      roughness: 0.08,
    })
  );
  lensGlass.rotation.z = Math.PI / 2;
  lensGlass.position.set(-0.215, opticY, wellZ);
  const beamStub0 = new THREE.Mesh(
    new THREE.CylinderGeometry(0.012, 0.012, 0.12, 10),
    new THREE.MeshBasicMaterial({ color: 0xfbbf24, transparent: true, opacity: 0.6 })
  );
  beamStub0.rotation.z = Math.PI / 2;
  beamStub0.position.set(-0.15, opticY, wellZ);
  srcGroup.add(srcBlock, srcHeatsink, lensTube, lensGlass, beamStub0);
  registerInstrumentPart(root, srcGroup, partsMeta.turb_light_source, handles);

  // 5. 90° NEPHELOMETRIC PHOTODIODE DETECTOR & BAFFLE (+X, +Y) — perpendicular along +Z axis
  const detGroup = new THREE.Group();
  const detMount = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.19, 0.16), navyMat);
  detMount.position.set(wellX, opticY, 0.09);
  const detPCB = new THREE.Mesh(
    new THREE.BoxGeometry(0.18, 0.14, 0.022),
    new THREE.MeshStandardMaterial({ color: 0x0f766e, roughness: 0.45, metalness: 0.2 })
  );
  detPCB.position.set(wellX, opticY, 0.175);
  const detBarrel = new THREE.Mesh(new THREE.CylinderGeometry(0.058, 0.064, 0.09, 16), steelMat);
  detBarrel.rotation.x = Math.PI / 2;
  detBarrel.position.set(wellX, opticY, -0.025);
  const apertureBaffle = new THREE.Mesh(new THREE.TorusGeometry(0.05, 0.012, 8, 18), trapBlackMat);
  apertureBaffle.position.set(wellX, opticY, -0.072);
  const scatterBeam90 = new THREE.Mesh(
    new THREE.CylinderGeometry(0.01, 0.01, 0.09, 10),
    new THREE.MeshBasicMaterial({ color: 0x2dd4bf, transparent: true, opacity: 0.65 })
  );
  scatterBeam90.rotation.x = Math.PI / 2;
  scatterBeam90.position.set(wellX, opticY, -0.09);
  detGroup.add(detMount, detPCB, detBarrel, apertureBaffle, scatterBeam90);
  registerInstrumentPart(root, detGroup, partsMeta.turb_detector_90, handles);

  // 6. FRONT LCD DISPLAY & SEALED KEYPAD (+Z)
  const panelPivot = new THREE.Group();
  panelPivot.position.set(0, footH + 0.31, 0.46);
  panelPivot.rotation.x = -0.46;

  const panelFrame = new THREE.Mesh(new THREE.BoxGeometry(1.12, 0.34, 0.05), navyMat);
  const screenPlane = new THREE.Mesh(
    new THREE.PlaneGeometry(0.82, 0.28),
    new THREE.MeshBasicMaterial({ map: createTurbidityScreenTexture() })
  );
  screenPlane.position.set(-0.08, 0.0, 0.027);

  // 4 sealed membrane keypad buttons on right side of display panel
  const keyColors = [0x0d9488, 0x38bdf8, 0x475569, 0x475569];
  keyColors.forEach((col, i) => {
    const row = Math.floor(i / 2);
    const colIdx = i % 2;
    const key = new THREE.Mesh(
      new THREE.BoxGeometry(0.075, 0.075, 0.024),
      new THREE.MeshStandardMaterial({ color: col, roughness: 0.35 })
    );
    key.position.set(0.41 + colIdx * 0.095, 0.055 - row * 0.11, 0.026);
    panelPivot.add(key);
  });

  panelPivot.add(panelFrame, screenPlane);
  registerInstrumentPart(root, panelPivot, partsMeta.turb_lcd_keypad, handles);

  root.updateMatrixWorld(true);
  const boundingBox = new THREE.Box3().setFromObject(root);
  const triangleCount = countObjectTriangles(root);

  return { root, parts: handles, source: 'procedural', triangleCount, boundingBox };
}
