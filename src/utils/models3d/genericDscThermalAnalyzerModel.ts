import * as THREE from 'three';
import type {
  Instrument3DAssembly,
  Instrument3DCameraPreset,
  Instrument3DPartHandle,
  Instrument3DPartMetadata,
} from '../../types/instrument3DModel';
import { countObjectTriangles, registerInstrumentPart } from '../instrument3DGlbLoader';

export const partsMeta: Record<string, Instrument3DPartMetadata> = {
  dsc_main_chassis: {
    id: 'dsc_main_chassis',
    nameAr: 'الهيكل الرئيسي ووحدة التبريد ومنافذ غاز N₂',
    nameEn: 'Main Analyzer Chassis & Gas Purge Manifold',
    roleAr:
      'قاعدة تحليل حراري متينة تضم إلكترونيات التضخيم التفاضلي ومبادلات التبريد ومنافذ التحكم بتدفق غاز التطهير النيتروجيني (N₂ Purge).',
    roleEn:
      'Robust thermal analyzer chassis integrating low-noise signal amplification, cooling vents, and precision N₂ purge gas inlet manifold.',
    specsAr: 'تطهير N₂ • عزل حراري • دقة قياس ميكروواط',
    specsEn: 'N₂ Purge Manifold • Insulated Frame • Cooling Louvers',
    accentHex: '#1E293B',
    explodeOffset: [0, 0, 0],
  },
  dsc_furnace_lid: {
    id: 'dsc_furnace_lid',
    nameAr: 'غطاء الفرن العازل المفصلي/المنزلق',
    nameEn: 'Layered Insulated Furnace Lid Assembly',
    roleAr:
      'غطاء فرن أسطواني ثقيل متعدد الطبقات يقلل الفقد الحراري ويوفر إغلاقاً مستقراً لجو الغاز الخامل حول وعاءي العينة والمرجع.',
    roleEn:
      'Heavy multi-layered insulated cylindrical lid hinged slightly open to expose the cell while minimizing convective heat loss during scans.',
    specsAr: 'طبقات عزل متتابعة • آلية إغلاق آلية • إحكام غازي',
    specsEn: 'Multi-Layer Insulation • Hinged/Automated Lid • Inert Seal',
    accentHex: '#334155',
    explodeOffset: [0, 0.24, 0.08],
  },
  dsc_furnace_block: {
    id: 'dsc_furnace_block',
    nameAr: 'حجرة الفرن الفضية وملف التسخين/التبريد',
    nameEn: 'Silver/Ceramic DSC Furnace Block & Heater',
    roleAr:
      'حجرة فرن من الفضة عالية التوصيل الحراري والخزف العازل تحيط بحساس التدفق الحراري لضمان تسخين خطي وتماثل حراري فائق.',
    roleEn:
      'High-conductivity silver and ceramic furnace block surrounded by precision heater windings for linear modulated heating and cooling.',
    specsAr: 'حجرة فضة/سيراميك • تسخين خطي متماثل • -90 إلى 550 °C',
    specsEn: 'Silver/Ceramic Block • Linear Heater • -90 to 550 °C',
    accentHex: '#F59E0B',
    explodeOffset: [-0.20, 0.14, 0],
  },
  dsc_pans_sensor: {
    id: 'dsc_pans_sensor',
    nameAr: 'وعاء العينة ووعاء المرجع على حساس التدفق الحراري',
    nameEn: 'Aluminum Sample/Reference Pans & Thermoelectric Disc',
    roleAr:
      'وعاءان متماثلان من الألمنيوم (Sample & Reference) موضوعان فوق قرص حراري (Constantan) لقياس فرق التدفق الحراري ΔQ بدقة.',
    roleEn:
      'Matched flat aluminum sample and reference pans seated symmetrically on a thermoelectric constantan heat-flux sensor disc.',
    specsAr: 'أوعية ألمنيوم متماثلة • حساس ΔQ حراري • USP <891>',
    specsEn: 'Matched Al Pans • Thermoelectric Disc • USP <891>',
    accentHex: '#0D9488',
    explodeOffset: [0, 0.10, 0.24],
  },
  dsc_autosampler: {
    id: 'dsc_autosampler',
    nameAr: 'برج وصينية التلقيم الآلي للأوعية',
    nameEn: 'Rotary Autosampler Carousel & Gripper Arm',
    roleAr:
      'صينية دوّارة تحمل عشرات الأوعية الصغيرة (Sample & Reference) مع ذراع التقاط آلية لنقل الأوعية بدقة داخل حجرة الفرن.',
    roleEn:
      'Rotary sample tray holding a ring of sealed aluminum pans paired with a slender robotic gripper arm for unattended batch sequencing.',
    specsAr: 'تلقيم آلي دوّار • ذراع التقاط دقيقة • تشغيل مستمر',
    specsEn: 'Rotary Pan Tray • Robotic Gripper Arm • Batch Runs',
    accentHex: '#06B6D4',
    explodeOffset: [0.22, 0.14, 0],
  },
  dsc_status_oled: {
    id: 'dsc_status_oled',
    nameAr: 'وحدة العرض الرقمية لحالة التدفق الحراري والحرارة',
    nameEn: 'Status OLED Panel — mW / °C/min',
    roleAr:
      'شاشة OLED أمامية مائلة تعرض منحنى التدفق الحراري التفاضلي (mW) ومعدل التسخين (°C/min) وحالة تطهير غاز N₂.',
    roleEn:
      'Front status OLED strip plotting live differential heat flow (mW), programmed heating rate (°C/min), and N₂ purge readiness.',
    specsAr: 'mW / °C/min • منحنى حراري مباشر • ISO 11357',
    specsEn: 'mW / °C/min • Live Thermogram • ISO 11357',
    accentHex: '#0284C7',
    explodeOffset: [0.08, 0.02, 0.24],
  },
};

export const cameraPreset: Instrument3DCameraPreset = {
  viewDirection: [1.80, 1.00, 3.05],
  fovDeg: 36,
  targetHeightFill: 0.62,
  usableHeightMarginFactor: 0.94,
  targetWidthFill: 0.87,
};

function createDscOledTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 192;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#07131e';
    ctx.fillRect(0, 0, 512, 192);

    ctx.strokeStyle = '#f59e0b';
    ctx.lineWidth = 4;
    ctx.strokeRect(8, 8, 496, 176);

    ctx.fillStyle = '#94a3b8';
    ctx.font = 'bold 16px ui-monospace, monospace';
    ctx.fillText('MODULATED DSC  •  USP <891> / ISO 11357', 24, 34);

    ctx.fillStyle = '#38bdf8';
    ctx.font = 'bold 42px ui-monospace, monospace';
    ctx.fillText('-14.8 mW', 24, 88);

    ctx.fillStyle = '#fbbf24';
    ctx.font = 'bold 28px ui-monospace, monospace';
    ctx.fillText('10.0 °C/min', 280, 82);

    // Compact DSC endothermic dip thermogram
    ctx.strokeStyle = '#2dd4bf';
    ctx.lineWidth = 3.5;
    ctx.beginPath();
    ctx.moveTo(24, 130);
    ctx.lineTo(185, 130);
    ctx.bezierCurveTo(218, 130, 232, 168, 256, 168);
    ctx.bezierCurveTo(280, 168, 294, 128, 330, 128);
    ctx.lineTo(486, 126);
    ctx.stroke();

    ctx.fillStyle = '#34d399';
    ctx.font = 'bold 16px ui-monospace, monospace';
    ctx.fillText('● N₂ PURGE: 50 mL/min   •   T: 162.4 °C', 24, 176);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  return tex;
}

export function build(): Instrument3DAssembly {
  const root = new THREE.Group();
  root.name = 'generic_dsc_thermal_analyzer_procedural';
  const handles: Instrument3DPartHandle[] = [];

  const bodyWhite = new THREE.MeshStandardMaterial({ color: 0xe6edf4, roughness: 0.28, metalness: 0.26 });
  const silverMat = new THREE.MeshStandardMaterial({ color: 0xdbe3ec, roughness: 0.18, metalness: 0.88 });
  const navyMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.42, metalness: 0.34 });
  const slateMat = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.46, metalness: 0.40 });
  const ceramicMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.60, metalness: 0.04 });
  const tealMat = new THREE.MeshStandardMaterial({ color: 0x0d9488, roughness: 0.28, metalness: 0.22 });
  const cyanMat = new THREE.MeshStandardMaterial({ color: 0x06b6d4, roughness: 0.26, metalness: 0.22 });
  const amberMat = new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.30, metalness: 0.24 });
  const copperMat = new THREE.MeshStandardMaterial({ color: 0xd97706, roughness: 0.28, metalness: 0.78 });
  const rubberMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.90 });

  const footH = 0.036;
  const baseH = 0.24;
  const deckY = footH + baseH; // 0.276
  const cellX = -0.17;
  const cellZ = 0.0;

  // 1. MAIN ANALYZER CHASSIS & GAS PURGE MANIFOLD (FIXED)
  const baseGroup = new THREE.Group();
  [
    [-0.38, -0.22],
    [0.38, -0.22],
    [-0.38, 0.22],
    [0.38, 0.22],
  ].forEach(([fx, fz]) => {
    const f = new THREE.Mesh(new THREE.CylinderGeometry(0.038, 0.046, footH, 14), rubberMat);
    f.position.set(fx, footH / 2, fz);
    baseGroup.add(f);
  });

  const lowerChassis = new THREE.Mesh(new THREE.BoxGeometry(0.92, baseH - 0.03, 0.56), navyMat);
  lowerChassis.position.set(0, footH + (baseH - 0.03) / 2, 0);
  const topShell = new THREE.Mesh(new THREE.BoxGeometry(0.90, 0.042, 0.54), bodyWhite);
  topShell.position.set(0, deckY - 0.014, 0);
  const amberBand = new THREE.Mesh(new THREE.BoxGeometry(0.928, 0.018, 0.568), amberMat);
  amberBand.position.set(0, footH + 0.14, 0);
  const tealTrim = new THREE.Mesh(new THREE.BoxGeometry(0.928, 0.014, 0.568), tealMat);
  tealTrim.position.set(0, footH + 0.06, 0);

  // Side cooling louvers
  for (let i = 0; i < 4; i++) {
    const vent = new THREE.Mesh(new THREE.BoxGeometry(0.012, 0.014, 0.28), slateMat);
    vent.position.set(-0.462, footH + 0.08 + i * 0.028, 0);
    baseGroup.add(vent);
  }

  // Left-side N2 purge gas inlet manifold fittings
  [-0.08, 0.02].forEach((gz, idx) => {
    const fitting = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.022, 0.056, 12), silverMat);
    fitting.rotation.z = Math.PI / 2;
    fitting.position.set(-0.48, footH + 0.16, gz);
    const collar = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.016, 12), idx === 0 ? tealMat : cyanMat);
    collar.rotation.z = Math.PI / 2;
    collar.position.set(-0.505, footH + 0.16, gz);
    baseGroup.add(fitting, collar);
  });

  baseGroup.add(lowerChassis, topShell, amberBand, tealTrim);
  registerInstrumentPart(root, baseGroup, partsMeta.dsc_main_chassis, handles);

  // 2. LAYERED INSULATED FURNACE LID ASSEMBLY (+Y, +Z) — hinged open to showcase pans
  const lidGroup = new THREE.Group();
  const hingePivot = new THREE.Group();
  hingePivot.position.set(cellX, deckY + 0.11, -0.175);
  hingePivot.rotation.x = -0.68; // opened cleanly backward-upward

  const lidBase = new THREE.Mesh(new THREE.CylinderGeometry(0.165, 0.175, 0.045, 24), silverMat);
  lidBase.position.set(0, 0.022, 0.175);
  const lidInsul = new THREE.Mesh(new THREE.CylinderGeometry(0.145, 0.155, 0.055, 24), navyMat);
  lidInsul.position.set(0, 0.072, 0.175);
  const lidCrown = new THREE.Mesh(new THREE.CylinderGeometry(0.125, 0.135, 0.024, 24), bodyWhite);
  lidCrown.position.set(0, 0.110, 0.175);
  const lidKnob = new THREE.Mesh(new THREE.CylinderGeometry(0.040, 0.046, 0.028, 16), amberMat);
  lidKnob.position.set(0, 0.134, 0.175);
  const lidArm = new THREE.Mesh(new THREE.BoxGeometry(0.068, 0.032, 0.18), slateMat);
  lidArm.position.set(0, 0.048, 0.08);

  hingePivot.add(lidBase, lidInsul, lidCrown, lidKnob, lidArm);
  lidGroup.add(hingePivot);
  registerInstrumentPart(root, lidGroup, partsMeta.dsc_furnace_lid, handles);

  // 3. SILVER/CERAMIC DSC FURNACE BLOCK & HEATER (-X, +Y)
  const furnaceGroup = new THREE.Group();
  // Outer insulated bezel collar
  const outerRing = new THREE.Mesh(new THREE.CylinderGeometry(0.195, 0.210, 0.10, 26), slateMat);
  outerRing.position.set(cellX, deckY + 0.05, cellZ);
  // White ceramic thermal barrier ring
  const ceramicCollar = new THREE.Mesh(new THREE.TorusGeometry(0.155, 0.018, 10, 26), ceramicMat);
  ceramicCollar.rotation.x = Math.PI / 2;
  ceramicCollar.position.set(cellX, deckY + 0.098, cellZ);
  // Silver inner furnace cavity well
  const silverWall = new THREE.Mesh(new THREE.CylinderGeometry(0.145, 0.138, 0.074, 24), silverMat);
  silverWall.position.set(cellX, deckY + 0.052, cellZ);
  // Amber heater winding band peeking around furnace skirt
  const heaterBand = new THREE.Mesh(new THREE.TorusGeometry(0.198, 0.010, 8, 26), amberMat);
  heaterBand.rotation.x = Math.PI / 2;
  heaterBand.position.set(cellX, deckY + 0.025, cellZ);

  furnaceGroup.add(outerRing, ceramicCollar, silverWall, heaterBand);
  registerInstrumentPart(root, furnaceGroup, partsMeta.dsc_furnace_block, handles);

  // 4. ALUMINUM SAMPLE/REFERENCE PANS & THERMOELECTRIC DISC (+Z)
  const pansGroup = new THREE.Group();
  const discY = deckY + 0.096;
  // Constantan thermoelectric heat-flux disc
  const fluxDisc = new THREE.Mesh(new THREE.CylinderGeometry(0.118, 0.122, 0.014, 24), copperMat);
  fluxDisc.position.set(cellX, discY, cellZ);

  // Symmetrical Sample Pan (left) & Reference Pan (right)
  [-0.048, 0.048].forEach((px, idx) => {
    const pedestal = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.040, 0.012, 18), silverMat);
    pedestal.position.set(cellX + px, discY + 0.012, cellZ);
    const pan = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.030, 0.024, 20), silverMat);
    pan.position.set(cellX + px, discY + 0.030, cellZ);
    const panLid = new THREE.Mesh(new THREE.CylinderGeometry(0.033, 0.033, 0.006, 20), idx === 0 ? tealMat : cyanMat);
    panLid.position.set(cellX + px, discY + 0.044, cellZ);
    pansGroup.add(pedestal, pan, panLid);
  });

  pansGroup.add(fluxDisc);
  registerInstrumentPart(root, pansGroup, partsMeta.dsc_pans_sensor, handles);

  // 5. ROTARY AUTOSAMPLER CAROUSEL & GRIPPER ARM (+X, +Y)
  const autoGroup = new THREE.Group();
  const trayX = 0.22;
  const trayZ = -0.02;
  const trayPedestal = new THREE.Mesh(new THREE.CylinderGeometry(0.155, 0.172, 0.042, 24), navyMat);
  trayPedestal.position.set(trayX, deckY + 0.021, trayZ);
  const carousel = new THREE.Mesh(new THREE.CylinderGeometry(0.185, 0.185, 0.022, 28), bodyWhite);
  carousel.position.set(trayX, deckY + 0.052, trayZ);
  const carouselRim = new THREE.Mesh(new THREE.TorusGeometry(0.185, 0.008, 8, 28), tealMat);
  carouselRim.rotation.x = Math.PI / 2;
  carouselRim.position.set(trayX, deckY + 0.062, trayZ);

  // Ring of 10 small aluminum DSC pans
  for (let i = 0; i < 10; i++) {
    const a = (i / 10) * Math.PI * 2;
    const pan = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.017, 0.018, 12), silverMat);
    pan.position.set(trayX + Math.cos(a) * 0.13, deckY + 0.072, trayZ + Math.sin(a) * 0.13);
    autoGroup.add(pan);
  }

  // Slender robotic tower & overhead gripper arm pointing toward furnace
  const tower = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.038, 0.24, 16), slateMat);
  tower.position.set(0.06, deckY + 0.12, -0.17);
  const armBeam = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.024, 0.034), silverMat);
  armBeam.position.set(0.10, deckY + 0.225, -0.11);
  armBeam.rotation.y = 0.42;
  const gripperHead = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.012, 0.055, 12), cyanMat);
  gripperHead.position.set(0.19, deckY + 0.19, -0.06);

  autoGroup.add(trayPedestal, carousel, carouselRim, tower, armBeam, gripperHead);
  registerInstrumentPart(root, autoGroup, partsMeta.dsc_autosampler, handles);

  // 6. STATUS OLED PANEL — mW / °C/min (+X, +Z)
  const uiGroup = new THREE.Group();
  const scrPivot = new THREE.Group();
  scrPivot.position.set(0.02, footH + 0.12, 0.298);
  scrPivot.rotation.x = -0.26;
  const bezel = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.18, 0.030), navyMat);
  const trim = new THREE.Mesh(new THREE.BoxGeometry(0.57, 0.014, 0.036), amberMat);
  trim.position.set(0, -0.09, 0);
  const lcd = new THREE.Mesh(
    new THREE.PlaneGeometry(0.50, 0.145),
    new THREE.MeshBasicMaterial({ map: createDscOledTexture() })
  );
  lcd.position.set(0, 0.004, 0.017);
  scrPivot.add(bezel, trim, lcd);
  uiGroup.add(scrPivot);
  registerInstrumentPart(root, uiGroup, partsMeta.dsc_status_oled, handles);

  root.updateMatrixWorld(true);
  const boundingBox = new THREE.Box3().setFromObject(root);
  const triangleCount = countObjectTriangles(root);

  return { root, parts: handles, source: 'procedural', triangleCount, boundingBox };
}
