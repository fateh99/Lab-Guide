import * as THREE from 'three';
import type {
  Instrument3DAssembly,
  Instrument3DCameraPreset,
  Instrument3DPartHandle,
  Instrument3DPartMetadata,
} from '../../types/instrument3DModel';
import { countObjectTriangles, registerInstrumentPart } from '../instrument3DGlbLoader';
import { buildClimaticChamberShell } from './ClimaticChamberBaseHelper';

export const partsMeta: Record<string, Instrument3DPartMetadata> = {
  ps_light_tight_cabinet: {
    id: 'ps_light_tight_cabinet',
    nameAr: 'الهيكل المحجوب ضوئياً والمرايا الداخلية العاكسة',
    nameEn: 'Light-Tight Cabinet & Reflective Liner',
    roleAr:
      'مقصورة معتمة بالكامل ومبطنة بألواح ألمنيوم مصقولة عاكسة لتعظيم تجانس توزيع الإشعاع المرئي وفوق البنفسجي فوق صينية العينات.',
    roleEn:
      'Light-tight enclosure lined with high-reflectance mirror panels maximizing uniform visible and UV-A dose distribution across the exposure deck.',
    specsAr: 'عزل ضوئي كامل • بطانة عاكسة • حماية UV للمشغل',
    specsEn: 'Light-Tight Shell • Mirror Liner • Operator UV Safe',
    accentHex: '#1E293B',
    explodeOffset: [0, 0, 0],
  },
  ps_uv_door: {
    id: 'ps_uv_door',
    nameAr: 'الباب الواقي من الأشعة فوق البنفسجية ومفتاح الأمان',
    nameEn: 'UV-Shielded Interlock Door',
    roleAr:
      'باب ثقيل محكم بنافذة ترشيح كهرمانية/برونزية تحجب UV-A لحماية العين، مع قاطع أمان يفصل المصابيح فوراً عند فتح الباب.',
    roleEn:
      'Heavy shielded door featuring a dark amber UV-blocking inspection strip and electrical interlock extinguishing lamps upon opening.',
    specsAr: 'نافذة حجب UV كهرمانية • قاطع أمان تلقائي • مانع تسرب ضوئي',
    specsEn: 'Amber UV-Block Window • Auto Interlock • Light Seal',
    accentHex: '#D97706',
    explodeOffset: [0, 0, 0.44],
  },
  ps_lamp_bank: {
    id: 'ps_lamp_bank',
    nameAr: 'وحدة مصابيح الضوء المرئي D65 وأشرطة UV-A',
    nameEn: 'D65 Visible & UV-A Lamp Bank',
    roleAr:
      'مصفوفة سقفية تجمع مصابيح الضوء النهاري القياسي D65 وأشرطة الأشعة فوق البنفسجية القريبة UV-A لتحقيق جرعة ICH Q1B الكاملة.',
    roleEn:
      'Overhead illumination bank pairing D65 cool-white daylight tubes with near-UV-A emitter strips delivering compliant ICH Q1B exposures.',
    specsAr: 'D65 (≥ 1.2M Lux·h) • UV-A (≥ 200 W·h/m²) • توزيع متماثل',
    specsEn: 'D65 Visible Tubes • UV-A Emitter Bank • ICH Q1B',
    accentHex: '#8B5CF6',
    explodeOffset: [0, 0.34, 0.14],
  },
  ps_exposure_tray: {
    id: 'ps_exposure_tray',
    nameAr: 'صينية تعريض العينات ومستشعرات القياس الضوئي',
    nameEn: 'Sample Exposure Tray & Lux/UV Radiometer Probes',
    roleAr:
      'صينية مسطحة في المنتصف لتعريض العبوات والأقراص مع مستشعري Lux وUV متصلين بالنظام لضبط الإشعاع التراكمي بدقة.',
    roleEn:
      'Flat centered exposure tray carrying open drug samples alongside calibrated Lux and UV-A radiometer probes tracking cumulative dose.',
    specsAr: 'صينية قابلة للضبط • مجسات Lux/UV مدمجة • قراءة مستمرة',
    specsEn: 'Centered Tray • Calibrated Lux/UV Probes • Open Exposure',
    accentHex: '#0D9488',
    explodeOffset: [-0.36, 0.0, 0.38],
  },
  ps_cooling_display: {
    id: 'ps_cooling_display',
    nameAr: 'وحدة التبريد الجانبية وشاشة الجرعة الضوئية',
    nameEn: 'Cooling Unit & Irradiance Display',
    roleAr:
      'مجموعة تبريد وتهوية تسحب حرارة المصابيح لإبقاء العينات عند 25 °C، مع شاشة رقمية تعرض Lux·h وW·h/m² التراكمية.',
    roleEn:
      'Active cooling deck removing lamp heat to keep samples near 25 °C, paired with a cumulative Lux·h and W·h/m² irradiance controller.',
    specsAr: '1.2M Lux·h / 200 W·h/m² • تبريد نشط للمصابيح',
    specsEn: 'Lux·h & W·h/m² Readout • Lamp Heat Rejection',
    accentHex: '#06B6D4',
    explodeOffset: [0.34, 0.12, 0.28],
  },
};

export const cameraPreset: Instrument3DCameraPreset = {
  viewDirection: [1.85, 0.78, 3.08],
  fovDeg: 36,
  targetHeightFill: 0.65,
  usableHeightMarginFactor: 0.94,
  targetWidthFill: 0.86,
};

function createPhotostabilityScreenTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 144;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#110f1d';
    ctx.fillRect(0, 0, 512, 144);
    ctx.strokeStyle = '#8b5cf6';
    ctx.lineWidth = 4;
    ctx.strokeRect(8, 8, 496, 128);

    ctx.fillStyle = '#f59e0b';
    ctx.fillRect(20, 20, 12, 104);

    ctx.fillStyle = '#cbd5e1';
    ctx.font = 'bold 16px ui-monospace, monospace';
    ctx.fillText('ICH Q1B PHOTOSTABILITY DOSE', 46, 38);

    ctx.fillStyle = '#f8fafc';
    ctx.font = 'bold 40px ui-monospace, monospace';
    ctx.fillText('1.2M', 46, 96);
    ctx.font = 'bold 18px ui-monospace, monospace';
    ctx.fillStyle = '#fbbf24';
    ctx.fillText('Lux·h (D65)', 46, 122);

    ctx.fillStyle = '#a78bfa';
    ctx.font = 'bold 40px ui-monospace, monospace';
    ctx.fillText('200', 284, 96);
    ctx.font = 'bold 18px ui-monospace, monospace';
    ctx.fillStyle = '#c4b5fd';
    ctx.fillText('W·h/m² (UV-A)', 284, 122);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  return tex;
}

export function build(): Instrument3DAssembly {
  const root = new THREE.Group();
  root.name = 'generic_photostability_chamber_procedural';
  const handles: Instrument3DPartHandle[] = [];

  const W = 1.18;
  const H = 1.46;
  const D = 0.78;
  const shell = buildClimaticChamberShell({
    width: W,
    height: H,
    depth: D,
    bodyColor: 0xe4e9f0,
    linerColor: 0xe2e8f0, // bright reflective liner
    frameColor: 0x1e293b,
    accentColor: 0x7c3aed,
    secondaryAccentColor: 0xf59e0b,
  });

  const navyMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.42, metalness: 0.34 });
  const slateMat = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.46, metalness: 0.38 });
  const steelMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.14, metalness: 0.92 });
  const amberShield = new THREE.MeshStandardMaterial({
    color: 0xb45309,
    transparent: true,
    opacity: 0.56,
    roughness: 0.16,
    depthWrite: false,
  });
  const tealMat = new THREE.MeshStandardMaterial({ color: 0x0d9488, roughness: 0.28, metalness: 0.22 });
  const uvTubeMat = new THREE.MeshStandardMaterial({
    color: 0x8b5cf6,
    emissive: 0x6d28d9,
    emissiveIntensity: 0.85,
    roughness: 0.2,
  });
  const d65TubeMat = new THREE.MeshStandardMaterial({
    color: 0xf8fafc,
    emissive: 0xe0f2fe,
    emissiveIntensity: 0.75,
    roughness: 0.2,
  });
  const amberMat = new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.34, metalness: 0.16 });
  const whiteMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.34, metalness: 0.04 });

  // 1. LIGHT-TIGHT CABINET & REFLECTIVE LINER (FIXED)
  registerInstrumentPart(root, shell.group, partsMeta.ps_light_tight_cabinet, handles);

  // 2. UV-SHIELDED INTERLOCK DOOR (+Z)
  const doorGroup = new THREE.Group();
  const dY = shell.interiorBaseY + shell.interiorHeight / 2;
  const dZ = D / 2 + 0.022;
  const solidTop = new THREE.Mesh(new THREE.BoxGeometry(W - 0.03, 0.32, 0.046), navyMat);
  solidTop.position.set(0, dY + shell.interiorHeight / 2 - 0.16, dZ);
  const solidBot = new THREE.Mesh(new THREE.BoxGeometry(W - 0.03, 0.32, 0.046), navyMat);
  solidBot.position.set(0, dY - shell.interiorHeight / 2 + 0.16, dZ);
  const sideL = new THREE.Mesh(new THREE.BoxGeometry(0.18, shell.interiorHeight - 0.64, 0.046), navyMat);
  sideL.position.set(-W / 2 + 0.105, dY, dZ);
  const sideR = sideL.clone();
  sideR.position.x = W / 2 - 0.105;

  // Narrow amber UV-shielded viewing slit
  const uvSlit = new THREE.Mesh(
    new THREE.BoxGeometry(W - 0.38, shell.interiorHeight - 0.64, 0.02),
    amberShield
  );
  uvSlit.position.set(0, dY, dZ);
  const handle = new THREE.Mesh(new THREE.BoxGeometry(0.036, 0.44, 0.05), amberMat);
  handle.position.set(-W / 2 + 0.08, dY, dZ + 0.048);

  doorGroup.add(solidTop, solidBot, sideL, sideR, uvSlit, handle);
  registerInstrumentPart(root, doorGroup, partsMeta.ps_uv_door, handles);

  // 3. D65 VISIBLE & UV-A LAMP BANK (+Y) — emissive strips, zero Bloom
  const lampGroup = new THREE.Group();
  const lY = shell.interiorBaseY + shell.interiorHeight - 0.08;
  const lampTray = new THREE.Mesh(new THREE.BoxGeometry(shell.interiorWidth - 0.08, 0.045, D - 0.18), steelMat);
  lampTray.position.set(0, lY + 0.03, 0.02);
  lampGroup.add(lampTray);

  [-0.20, -0.07, 0.07, 0.20].forEach((lz, i) => {
    const isUV = i % 2 === 1;
    const tube = new THREE.Mesh(
      new THREE.CylinderGeometry(0.02, 0.02, shell.interiorWidth - 0.16, 12),
      isUV ? uvTubeMat : d65TubeMat
    );
    tube.rotation.z = Math.PI / 2;
    tube.position.set(0, lY - 0.015, lz + 0.02);
    lampGroup.add(tube);
  });
  registerInstrumentPart(root, lampGroup, partsMeta.ps_lamp_bank, handles);

  // 4. SAMPLE EXPOSURE TRAY & RADIOMETER PROBES (-X, +Z)
  const trayGroup = new THREE.Group();
  const tY = shell.interiorBaseY + 0.44;
  const tray = new THREE.Mesh(new THREE.BoxGeometry(shell.interiorWidth - 0.10, 0.022, D - 0.22), steelMat);
  tray.position.set(0, tY, 0.02);
  trayGroup.add(tray);

  // Flat exposed sample dishes + blisters + 2 radiometer probe pucks
  [-0.30, -0.06, 0.16].forEach((sx, i) => {
    const dish = new THREE.Mesh(new THREE.CylinderGeometry(0.072, 0.072, 0.024, 16), whiteMat);
    dish.position.set(sx, tY + 0.022, 0.04);
    const sample = new THREE.Mesh(new THREE.BoxGeometry(0.065, 0.016, 0.065), i === 1 ? amberMat : tealMat);
    sample.position.set(sx, tY + 0.04, 0.04);
    trayGroup.add(dish, sample);
  });
  // Lux & UV-A radiometer sensor pucks
  const luxProbe = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.045, 0.04, 14), d65TubeMat);
  luxProbe.position.set(0.36, tY + 0.03, 0.12);
  const uvProbe = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.045, 0.04, 14), uvTubeMat);
  uvProbe.position.set(0.36, tY + 0.03, -0.06);
  trayGroup.add(luxProbe, uvProbe);
  registerInstrumentPart(root, trayGroup, partsMeta.ps_exposure_tray, handles);

  // 5. COOLING UNIT & IRRADIANCE DISPLAY (+X, +Z)
  const coolGroup = new THREE.Group();
  const bezel = new THREE.Mesh(new THREE.BoxGeometry(0.72, 0.155, 0.044), navyMat);
  bezel.position.set(0, shell.headerCenterY, D / 2 + 0.012);
  const lcd = new THREE.Mesh(
    new THREE.PlaneGeometry(0.66, 0.132),
    new THREE.MeshBasicMaterial({ map: createPhotostabilityScreenTexture() })
  );
  lcd.position.set(0, shell.headerCenterY, D / 2 + 0.036);

  const coolBlock = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.16, 0.42), slateMat);
  coolBlock.position.set(0.24, shell.footHeight + 0.11, -0.02);
  coolGroup.add(bezel, lcd, coolBlock);
  registerInstrumentPart(root, coolGroup, partsMeta.ps_cooling_display, handles);

  root.updateMatrixWorld(true);
  const boundingBox = new THREE.Box3().setFromObject(root);
  const triangleCount = countObjectTriangles(root);

  return { root, parts: handles, source: 'procedural', triangleCount, boundingBox };
}
