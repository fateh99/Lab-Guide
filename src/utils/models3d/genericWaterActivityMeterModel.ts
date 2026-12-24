import * as THREE from 'three';
import type {
  Instrument3DAssembly,
  Instrument3DCameraPreset,
  Instrument3DPartHandle,
  Instrument3DPartMetadata,
} from '../../types/instrument3DModel';
import { countObjectTriangles, registerInstrumentPart } from '../instrument3DGlbLoader';

export const partsMeta: Record<string, Instrument3DPartMetadata> = {
  aw_enclosure_base: {
    id: 'aw_enclosure_base',
    nameAr: 'الهيكل الخارجي وأرجل التثبيت',
    nameEn: 'Compact Enclosure & Electronics Base',
    roleAr:
      'هيكل مكتبي مدمج ومدوّر الحواف يضم اللوحات الإلكترونية ووحدة التحكم الحراري ومجرى تهوية المروحة مع قواعد مطاطية مانعة للانزلاق.',
    roleEn:
      'Rounded compact white and navy enclosure housing signal processing electronics, power supply, thermal baffling, and rubber leveling feet.',
    specsAr: 'تصميم مكتبي مدمج • قواعد مانعة للاهتزاز • عزل حراري',
    specsEn: 'Compact Rounded Chassis • Anti-Slip Feet • Thermal Base',
    accentHex: '#1E293B',
    explodeOffset: [0, 0, 0],
  },
  aw_chamber_drawer: {
    id: 'aw_chamber_drawer',
    nameAr: 'درج/غطاء حجرة القياس المحكم',
    nameEn: 'Sealed Sample Chamber Drawer/Lid',
    roleAr:
      'درج أمامي محكم الإغلاق مزوّد بحشية مطاطية (O-Ring) لعزل حجرة العينة تماماً عن رطوبة الغرفة أثناء بلوغ التوازن البخاري.',
    roleEn:
      'Front sealed sample chamber drawer lined with an elastomeric gasket to hermetically isolate the headspace from ambient humidity.',
    specsAr: 'إغلاق محكم O-Ring • مقبض قفل أمامي • حجرة متوازنة',
    specsEn: 'Hermetic O-Ring Seal • Front Latch Handle • Equilibration Bay',
    accentHex: '#334155',
    explodeOffset: [0, 0, 0.24],
  },
  aw_sample_cup: {
    id: 'aw_sample_cup',
    nameAr: 'كوب العينة الدائري والعينة الاختبارية',
    nameEn: 'Sample Cup & Solid/Powder Matrix',
    roleAr:
      'كوب قياس شفاف مخصّص للاستعمال المخبري مملوء بطبقة متجانسة من المسحوق أو الحبيبات الصيدلانية أو الغذائية لتحقيق توازن بخار سريع.',
    roleEn:
      'Clear disposable sample cup filled uniformly with light granular/powder test matrix to equilibrate headspace relative humidity rapidly.',
    specsAr: 'كوب شفاف 15 mL • طبقة عينة متجانسة • مسحوق/حبيبات',
    specsEn: 'Clear 15 mL Cup • Uniform Sample Layer • Powder/Granules',
    accentHex: '#F59E0B',
    explodeOffset: [-0.20, 0.04, 0.22],
  },
  aw_chilled_mirror: {
    id: 'aw_chilled_mirror',
    nameAr: 'قرص المرآة المبرّدة ووحدة Peltier والمروحة',
    nameEn: 'Chilled Mirror Disc, Peltier Cooler & Mini Fan',
    roleAr:
      'مرآة فولاذية لامعة مبرَّدة إلكترونياً عبر شريحة Peltier ومروحة مصغّرة لخفض حرارتها بدقة حتى لحظة تكثّف الندى فوق سطحها.',
    roleEn:
      'Polished stainless mirror disc cooled precisely by a thermoelectric Peltier stack and miniature exhaust fan to detect condensation dew point.',
    specsAr: 'تبريد Peltier دقيق • مرآة فولاذية عاكسة • مروحة تبريد داخلية',
    specsEn: 'Peltier Cooler • Mirror-Polish Disc • Mini Circulation Fan',
    accentHex: '#0D9488',
    explodeOffset: [0, 0.22, 0.12],
  },
  aw_ir_dew_sensors: {
    id: 'aw_ir_dew_sensors',
    nameAr: 'حساس الأشعة تحت الحمراء وحساس نقطة الندى البصري',
    nameEn: 'IR Sample Temp Sensor & Optical Dew Detector',
    roleAr:
      'حساس IR غير تلامسي يقيس حرارة العينة مباشرةً، إلى جانب كاشف ضوئي يرصد أول تغيّر في انعكاس المرآة لتحديد نقطة الندى ونشاط الماء aw.',
    roleEn:
      'Non-contact IR thermopile measuring sample surface temperature alongside an optical LED/photodiode tracking mirror condensation onset.',
    specsAr: 'دقة ±0.003 aw • قياس IR غير تلامسي • كشف بصري للندى',
    specsEn: '±0.003 aw Accuracy • Non-Contact IR • Optical Dew Detector',
    accentHex: '#06B6D4',
    explodeOffset: [0.22, 0.18, 0.04],
  },
  aw_lcd_display: {
    id: 'aw_lcd_display',
    nameAr: 'شاشة العرض الرقمية ولوحة التحكم',
    nameEn: 'Sloped LCD Display — aw / °C',
    roleAr:
      'شاشة رقمية مائلة ذات تباين عالٍ تعرض قيمة النشاط المائي المباشرة (0.542 aw) وحرارة العينة (25.0 °C) وحالة التوازن.',
    roleEn:
      'High-contrast sloped LCD panel showing live water activity (0.542 aw), sample temperature (25.0 °C), and equilibrium confirmation.',
    specsAr: '0.542 aw • 25.0 °C • USP <922> / <1112> / ISO 18787',
    specsEn: '0.542 aw • 25.0 °C • USP <922> / <1112> / ISO 18787',
    accentHex: '#0284C7',
    explodeOffset: [0, 0.20, -0.06],
  },
};

export const cameraPreset: Instrument3DCameraPreset = {
  viewDirection: [1.80, 1.02, 3.0],
  fovDeg: 36,
  targetHeightFill: 0.62,
  usableHeightMarginFactor: 0.94,
  targetWidthFill: 0.85,
};

function createWaterActivityScreenTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 240;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#07131e';
    ctx.fillRect(0, 0, 512, 240);

    ctx.strokeStyle = '#06b6d4';
    ctx.lineWidth = 5;
    ctx.strokeRect(8, 8, 496, 224);

    ctx.fillStyle = '#0d9488';
    ctx.fillRect(18, 18, 476, 34);
    ctx.fillStyle = '#f8fafc';
    ctx.font = 'bold 17px ui-monospace, monospace';
    ctx.fillText('CHILLED MIRROR  •  WATER ACTIVITY', 30, 41);

    ctx.fillStyle = '#38bdf8';
    ctx.font = 'bold 68px ui-monospace, monospace';
    ctx.fillText('0.542', 32, 130);
    ctx.fillStyle = '#2dd4bf';
    ctx.font = 'bold 40px ui-monospace, monospace';
    ctx.fillText('aw', 308, 126);

    ctx.fillStyle = '#1e293b';
    ctx.fillRect(30, 152, 452, 54);
    ctx.fillStyle = '#fbbf24';
    ctx.font = 'bold 30px ui-monospace, monospace';
    ctx.fillText('25.0 °C', 46, 189);
    ctx.fillStyle = '#34d399';
    ctx.font = 'bold 22px ui-monospace, monospace';
    ctx.fillText('● EQUILIBRIUM', 240, 188);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  return tex;
}

export function build(): Instrument3DAssembly {
  const root = new THREE.Group();
  root.name = 'generic_water_activity_meter_procedural';
  const handles: Instrument3DPartHandle[] = [];

  const bodyWhite = new THREE.MeshStandardMaterial({ color: 0xeaf0f6, roughness: 0.28, metalness: 0.20 });
  const navyMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.42, metalness: 0.34 });
  const slateMat = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.48, metalness: 0.38 });
  const steelMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.14, metalness: 0.94 });
  const mirrorMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.06, metalness: 0.98 });
  const tealMat = new THREE.MeshStandardMaterial({ color: 0x0d9488, roughness: 0.28, metalness: 0.22 });
  const cyanMat = new THREE.MeshStandardMaterial({ color: 0x06b6d4, roughness: 0.26, metalness: 0.22 });
  const amberMat = new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.32, metalness: 0.20 });
  const powderMat = new THREE.MeshStandardMaterial({ color: 0xfde68a, roughness: 0.85, metalness: 0.02 });
  const rubberMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.90 });

  const cupGlassMat = new THREE.MeshStandardMaterial({
    color: 0xdbeafe,
    transparent: true,
    opacity: 0.40,
    roughness: 0.10,
    depthWrite: false,
    side: THREE.DoubleSide,
  });

  const footH = 0.036;

  // 1. COMPACT ENCLOSURE & ELECTRONICS BASE (FIXED)
  const baseGroup = new THREE.Group();
  [
    [-0.25, -0.22],
    [0.25, -0.22],
    [-0.25, 0.22],
    [0.25, 0.22],
  ].forEach(([fx, fz]) => {
    const pad = new THREE.Mesh(new THREE.CylinderGeometry(0.038, 0.046, footH, 14), rubberMat);
    pad.position.set(fx, footH / 2, fz);
    baseGroup.add(pad);
  });

  // Lower navy base skirt
  const skirt = new THREE.Mesh(new THREE.BoxGeometry(0.66, 0.12, 0.62), navyMat);
  skirt.position.set(0, footH + 0.06, 0);
  // Teal water-accent perimeter band
  const band = new THREE.Mesh(new THREE.BoxGeometry(0.672, 0.020, 0.632), tealMat);
  band.position.set(0, footH + 0.122, 0);
  // Main rounded-feel upper white housing (split back deck + side cheeks around chamber)
  const rearBody = new THREE.Mesh(new THREE.BoxGeometry(0.64, 0.28, 0.34), bodyWhite);
  rearBody.position.set(0, footH + 0.27, -0.14);
  const sideL = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.19, 0.28), bodyWhite);
  sideL.position.set(-0.25, footH + 0.225, 0.16);
  const sideR = sideL.clone();
  sideR.position.x = 0.25;
  // Soft rounded top shoulder cylinders
  const shoulderL = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.60, 14), bodyWhite);
  shoulderL.rotation.z = Math.PI / 2;
  shoulderL.position.set(0, footH + 0.40, -0.26);
  const shoulderF = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.64, 14), bodyWhite);
  shoulderF.rotation.z = Math.PI / 2;
  shoulderF.position.set(0, footH + 0.39, 0.01);

  // Recessed dark well floor inside chamber
  const wellFloor = new THREE.Mesh(new THREE.CylinderGeometry(0.148, 0.152, 0.024, 24), slateMat);
  wellFloor.position.set(0, footH + 0.14, 0.15);
  const wellCollar = new THREE.Mesh(new THREE.TorusGeometry(0.148, 0.012, 8, 24), steelMat);
  wellCollar.rotation.x = Math.PI / 2;
  wellCollar.position.set(0, footH + 0.156, 0.15);

  baseGroup.add(skirt, band, rearBody, sideL, sideR, shoulderL, shoulderF, wellFloor, wellCollar);
  registerInstrumentPart(root, baseGroup, partsMeta.aw_enclosure_base, handles);

  // 2. SEALED SAMPLE CHAMBER DRAWER/LID (+Z)
  const drawerGroup = new THREE.Group();
  const drawerBase = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.038, 0.28), navyMat);
  drawerBase.position.set(0, footH + 0.148, 0.20);
  const frontFace = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.115, 0.042), bodyWhite);
  frontFace.position.set(0, footH + 0.19, 0.33);
  const handleBar = new THREE.Mesh(new THREE.BoxGeometry(0.15, 0.020, 0.028), tealMat);
  handleBar.position.set(0, footH + 0.195, 0.36);
  // Circular sealing O-ring gasket seat
  const oRing = new THREE.Mesh(new THREE.TorusGeometry(0.132, 0.010, 8, 24), rubberMat);
  oRing.rotation.x = Math.PI / 2;
  oRing.position.set(0, footH + 0.172, 0.17);
  // Side drawer slide rails
  [-0.175, 0.175].forEach((rx) => {
    const rail = new THREE.Mesh(new THREE.BoxGeometry(0.016, 0.022, 0.22), steelMat);
    rail.position.set(rx, footH + 0.148, 0.18);
    drawerGroup.add(rail);
  });

  drawerGroup.add(drawerBase, frontFace, handleBar, oRing);
  registerInstrumentPart(root, drawerGroup, partsMeta.aw_chamber_drawer, handles);

  // 3. SAMPLE CUP & SOLID/POWDER MATRIX (-X, +Z)
  const cupGroup = new THREE.Group();
  const cupY = footH + 0.172;
  const cupWall = new THREE.Mesh(new THREE.CylinderGeometry(0.105, 0.102, 0.056, 24, 1, true), cupGlassMat);
  cupWall.position.set(0, cupY + 0.028, 0.16);
  const cupBottom = new THREE.Mesh(new THREE.CylinderGeometry(0.102, 0.102, 0.008, 24), cupGlassMat);
  cupBottom.position.set(0, cupY + 0.004, 0.16);
  const cupRim = new THREE.Mesh(new THREE.TorusGeometry(0.105, 0.005, 8, 24), cyanMat);
  cupRim.rotation.x = Math.PI / 2;
  cupRim.position.set(0, cupY + 0.056, 0.16);

  // Light granular powder sample filling cup bottom half
  const sampleFill = new THREE.Mesh(new THREE.CylinderGeometry(0.095, 0.094, 0.028, 22), powderMat);
  sampleFill.position.set(0, cupY + 0.018, 0.16);
  // Tiny surface granules for visual texture
  [
    [-0.04, 0.02],
    [0.03, -0.03],
    [0.0, 0.04],
    [-0.02, -0.04],
    [0.05, 0.01],
  ].forEach(([gx, gz]) => {
    const grain = new THREE.Mesh(new THREE.SphereGeometry(0.009, 6, 5), amberMat);
    grain.scale.set(1.2, 0.65, 1.0);
    grain.position.set(gx, cupY + 0.033, 0.16 + gz);
    cupGroup.add(grain);
  });

  cupGroup.add(cupWall, cupBottom, cupRim, sampleFill);
  registerInstrumentPart(root, cupGroup, partsMeta.aw_sample_cup, handles);

  // 4. CHILLED MIRROR DISC, PELTIER COOLER & MINI FAN (+Y, +Z)
  const mirrorGroup = new THREE.Group();
  const mY = footH + 0.295;
  // Upper chamber ceiling cap holding optics
  const capRing = new THREE.Mesh(new THREE.CylinderGeometry(0.135, 0.140, 0.028, 24), navyMat);
  capRing.position.set(0, mY + 0.036, 0.15);
  // Polished silver chilled mirror disc facing sample cup
  const mirrorDisc = new THREE.Mesh(new THREE.CylinderGeometry(0.052, 0.052, 0.014, 24), mirrorMat);
  mirrorDisc.position.set(0, mY + 0.015, 0.15);
  const mirrorCollar = new THREE.Mesh(new THREE.TorusGeometry(0.055, 0.006, 8, 24), tealMat);
  mirrorCollar.rotation.x = Math.PI / 2;
  mirrorCollar.position.set(0, mY + 0.016, 0.15);
  // Thermoelectric Peltier ceramic stack
  const peltier = new THREE.Mesh(new THREE.BoxGeometry(0.088, 0.020, 0.088), bodyWhite);
  peltier.position.set(0, mY + 0.056, 0.15);
  // Aluminum finned heatsink & mini fan
  for (let i = 0; i < 4; i++) {
    const fin = new THREE.Mesh(new THREE.BoxGeometry(0.10, 0.028, 0.008), steelMat);
    fin.position.set(0, mY + 0.080, 0.115 + i * 0.022);
    mirrorGroup.add(fin);
  }
  const fanHousing = new THREE.Mesh(new THREE.CylinderGeometry(0.044, 0.044, 0.020, 16), slateMat);
  fanHousing.position.set(0, mY + 0.104, 0.15);
  const fanHub = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.016, 0.024, 12), cyanMat);
  fanHub.position.set(0, mY + 0.106, 0.15);

  mirrorGroup.add(capRing, mirrorDisc, mirrorCollar, peltier, fanHousing, fanHub);
  registerInstrumentPart(root, mirrorGroup, partsMeta.aw_chilled_mirror, handles);

  // 5. IR SAMPLE TEMP SENSOR & OPTICAL DEW DETECTOR (+X, +Y)
  const sensorGroup = new THREE.Group();
  // IR thermopile barrel angled toward sample powder
  const irBarrel = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.020, 0.068, 12), slateMat);
  irBarrel.position.set(-0.078, mY + 0.032, 0.15);
  irBarrel.rotation.z = -0.35;
  const irLens = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.012, 12), amberMat);
  irLens.position.set(-0.068, mY + 0.002, 0.15);
  irLens.rotation.z = -0.35;

  // Optical dew-point LED + photodiode aimed at mirror surface
  const dewOptic = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.016, 0.062, 12), navyMat);
  dewOptic.position.set(0.078, mY + 0.034, 0.15);
  dewOptic.rotation.z = 0.42;
  const dewTip = new THREE.Mesh(new THREE.CylinderGeometry(0.010, 0.010, 0.012, 10), cyanMat);
  dewTip.position.set(0.066, mY + 0.006, 0.15);
  dewTip.rotation.z = 0.42;

  // Connecting harness block
  const harness = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.022, 0.044), tealMat);
  harness.position.set(0.08, mY + 0.062, 0.06);

  sensorGroup.add(irBarrel, irLens, dewOptic, dewTip, harness);
  registerInstrumentPart(root, sensorGroup, partsMeta.aw_ir_dew_sensors, handles);

  // 6. SLOPED LCD DISPLAY — aw / °C (+Y)
  const uiGroup = new THREE.Group();
  const scrPivot = new THREE.Group();
  scrPivot.position.set(0, footH + 0.43, -0.09);
  scrPivot.rotation.x = -0.78; // comfortably sloped upward toward operator
  const bezel = new THREE.Mesh(new THREE.BoxGeometry(0.50, 0.25, 0.032), navyMat);
  const trim = new THREE.Mesh(new THREE.BoxGeometry(0.512, 0.016, 0.038), cyanMat);
  trim.position.set(0, -0.125, 0);
  const lcd = new THREE.Mesh(
    new THREE.PlaneGeometry(0.44, 0.205),
    new THREE.MeshBasicMaterial({ map: createWaterActivityScreenTexture() })
  );
  lcd.position.set(0, 0.004, 0.018);
  scrPivot.add(bezel, trim, lcd);
  uiGroup.add(scrPivot);
  registerInstrumentPart(root, uiGroup, partsMeta.aw_lcd_display, handles);

  root.updateMatrixWorld(true);
  const boundingBox = new THREE.Box3().setFromObject(root);
  const triangleCount = countObjectTriangles(root);

  return { root, parts: handles, source: 'procedural', triangleCount, boundingBox };
}
