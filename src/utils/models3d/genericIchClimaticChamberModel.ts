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
  ich_chamber_body: {
    id: 'ich_chamber_body',
    nameAr: 'الهيكل المعزول ومقصورة التكييف الداخلية',
    nameEn: 'Insulated Chamber Body & Air Ducts',
    roleAr:
      'خزانة ثبات دوائية معزولة بالكامل ومزوّدة بقنوات توزيع هواء صفحي خلفية تضمن تجانس الحرارة والرطوبة في جميع زوايا الحجرة.',
    roleEn:
      'Fully insulated pharmaceutical stability cabinet fitted with rear laminar air ducts uniformizing temperature and humidity top-to-bottom.',
    specsAr: 'عزل حراري كثيف • توزيع هواء متجانس • بطانة فولاذ 304',
    specsEn: 'Insulated Shell • Uniform Air Ducts • 304 Stainless Liner',
    accentHex: '#1E293B',
    explodeOffset: [0, 0, 0],
  },
  ich_dual_doors: {
    id: 'ich_dual_doors',
    nameAr: 'الباب الخارجي والزجاج الداخلي المزدوج',
    nameEn: 'Outer Insulated Door & Inner Glass Door',
    roleAr:
      'نظام بابين متتاليين: باب خارجي محكم بنافذة معاينة مزدوجة وباب زجاجي داخلي شفاف يسمح بفحص العبوات دون فقدان الرطوبة أو الحرارة.',
    roleEn:
      'Dual-door containment combining a gasketed outer door with a clear inner glass door so visual checks preserve set °C and %RH.',
    specsAr: 'زجاج مزدوج مضاد للتكثف • جوان سيليكون • قفل أمان',
    specsEn: 'Double-Pane Glass • Silicone Seal • Keyed Door Lock',
    accentHex: '#38BDF8',
    explodeOffset: [0, 0, 0.44],
  },
  ich_shelves_samples: {
    id: 'ich_shelves_samples',
    nameAr: 'الرفوف المعدنية وعبوات دراسات الثبات',
    nameEn: 'Perforated Shelves & Stability Vials/Blisters',
    roleAr:
      'أربعة رفوف شبكية تسمح بتدفق الهواء الرطب بحرية حول علب الأدوية والبلسترات وقوارير الأمبولات ضمن برامج ICH Q1A.',
    roleEn:
      'Four perforated stainless wire shelves enabling free conditioned-air circulation around blister packs, cartons, and amber vials.',
    specsAr: '4 رفوف مثقّبة • عبوات وقوارير ثبات • توزيع قياسي',
    specsEn: '4 Wire Shelves • Blisters & Vials • ICH Q1A Layout',
    accentHex: '#0D9488',
    explodeOffset: [-0.36, 0.0, 0.40],
  },
  ich_humidifier_coil: {
    id: 'ich_humidifier_coil',
    nameAr: 'وحدة الترطيب بالبخار ومبادل التبريد الخلفي',
    nameEn: 'Steam Humidifier Tank & Refrigeration Coil',
    roleAr:
      'مولّد بخار نقي وخزان مياه منزوع الأيونات أسفل المقصورة يعملان بالتكامل مع مبادل التبريد الخلفي لضبط الرطوبة النسبية بدقة.',
    roleEn:
      'Bottom deionized-water steam humidifier tank paired with a rear finned refrigeration coil maintaining stable %RH across long-term pulls.',
    specsAr: 'خزان ترطيب سفلي • مبادل تبريد خلفي • دقة ±2% RH',
    specsEn: 'Steam Humidifier • Finned Cooling Coil • ±2% RH',
    accentHex: '#06B6D4',
    explodeOffset: [0.34, 0.16, 0.10],
  },
  ich_pid_controller: {
    id: 'ich_pid_controller',
    nameAr: 'وحدة التحكم الرقمية ومستشعر T/RH ومنبه الإنذار',
    nameEn: 'PID Controller, T/RH Sensor & Alarm Beacon',
    roleAr:
      'شاشة تحكم علوية تعرض 25.0 °C / 60% RH وتتابع مستشعر الحرارة والرطوبة مع منبه ضوئي فوري لأي انحراف خارج حدود ICH.',
    roleEn:
      'Upper PID controller reading 25.0 °C / 60% RH connected to calibrated dual T/RH probes and a visual excursion alarm beacon.',
    specsAr: '25.0 °C / 60% RH • إنذار ضوئي فوري • سجل 21 CFR',
    specsEn: '25.0 °C / 60% RH • Alarm Beacon • Audit Log',
    accentHex: '#0284C7',
    explodeOffset: [0, 0.30, 0.22],
  },
};

export const cameraPreset: Instrument3DCameraPreset = {
  viewDirection: [1.85, 0.72, 3.12],
  fovDeg: 36,
  targetHeightFill: 0.66,
  usableHeightMarginFactor: 0.94,
  targetWidthFill: 0.85,
};

function createIchScreenTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 144;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#071422';
    ctx.fillRect(0, 0, 512, 144);
    ctx.strokeStyle = '#0d9488';
    ctx.lineWidth = 4;
    ctx.strokeRect(8, 8, 496, 128);

    ctx.fillStyle = '#06b6d4';
    ctx.fillRect(20, 20, 12, 104);

    ctx.fillStyle = '#94a3b8';
    ctx.font = 'bold 16px ui-monospace, monospace';
    ctx.fillText('ICH Q1A(R2) STABILITY CHAMBER', 46, 38);

    ctx.fillStyle = '#38bdf8';
    ctx.font = 'bold 52px ui-monospace, monospace';
    ctx.fillText('25.0°C', 46, 102);

    ctx.fillStyle = '#2dd4bf';
    ctx.font = 'bold 52px ui-monospace, monospace';
    ctx.fillText('60%', 266, 102);
    ctx.font = 'bold 20px ui-monospace, monospace';
    ctx.fillText('RH', 368, 98);

    ctx.fillStyle = '#10b981';
    ctx.font = 'bold 18px ui-monospace, monospace';
    ctx.fillText('● IN SPEC', 392, 52);
    ctx.fillStyle = '#cbd5e1';
    ctx.font = 'bold 15px ui-monospace, monospace';
    ctx.fillText('PID: LOCKED', 392, 126);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  return tex;
}

export function build(): Instrument3DAssembly {
  const root = new THREE.Group();
  root.name = 'generic_ich_climatic_chamber_procedural';
  const handles: Instrument3DPartHandle[] = [];

  const W = 0.98;
  const H = 1.76;
  const D = 0.78;
  const shell = buildClimaticChamberShell({
    width: W,
    height: H,
    depth: D,
    bodyColor: 0xecf2f8,
    linerColor: 0xcbd5e1,
    frameColor: 0x1e293b,
    accentColor: 0x0d9488,
    secondaryAccentColor: 0x38bdf8,
  });

  const navyMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.42, metalness: 0.3 });
  const steelMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.22, metalness: 0.84 });
  const slateMat = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.46, metalness: 0.36 });
  const tealMat = new THREE.MeshStandardMaterial({ color: 0x0d9488, roughness: 0.28, metalness: 0.22 });
  const cyanMat = new THREE.MeshStandardMaterial({ color: 0x06b6d4, roughness: 0.28, metalness: 0.22 });
  const blueMat = new THREE.MeshStandardMaterial({ color: 0x0284c7, roughness: 0.36, metalness: 0.12 });
  const amberMat = new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.36, metalness: 0.1 });
  const whiteBox = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.34, metalness: 0.04 });
  const beaconMat = new THREE.MeshStandardMaterial({
    color: 0x10b981,
    emissive: 0x059669,
    emissiveIntensity: 0.65,
    roughness: 0.2,
  });
  const glassMat = new THREE.MeshStandardMaterial({
    color: 0xdbeafe,
    transparent: true,
    opacity: 0.28,
    roughness: 0.06,
    depthWrite: false,
  });
  const waterMat = new THREE.MeshStandardMaterial({
    color: 0x38bdf8,
    transparent: true,
    opacity: 0.52,
    roughness: 0.12,
    depthWrite: false,
  });

  // 1. INSULATED CHAMBER BODY & AIR DUCTS (FIXED)
  // Add subtle vertical rear air-duct baffle strip
  const ductStrip = new THREE.Mesh(
    new THREE.BoxGeometry(0.46, shell.interiorHeight - 0.12, 0.025),
    steelMat
  );
  ductStrip.position.set(0, shell.interiorBaseY + shell.interiorHeight / 2, -D / 2 + 0.08);
  shell.group.add(ductStrip);
  registerInstrumentPart(root, shell.group, partsMeta.ich_chamber_body, handles);

  // 2. OUTER INSULATED DOOR & INNER GLASS DOOR (+Z)
  const doorGroup = new THREE.Group();
  const dY = shell.interiorBaseY + shell.interiorHeight / 2;
  const dZ = D / 2 + 0.022;
  const st = 0.085;

  const oTop = new THREE.Mesh(new THREE.BoxGeometry(W - 0.03, st, 0.044), navyMat);
  oTop.position.set(0, dY + shell.interiorHeight / 2 - st / 2, dZ);
  const oBot = new THREE.Mesh(new THREE.BoxGeometry(W - 0.03, st, 0.044), navyMat);
  oBot.position.set(0, dY - shell.interiorHeight / 2 + st / 2, dZ);
  const oLeft = new THREE.Mesh(new THREE.BoxGeometry(st, shell.interiorHeight - st * 2, 0.044), navyMat);
  oLeft.position.set(-W / 2 + 0.015 + st / 2, dY, dZ);
  const oRight = oLeft.clone();
  oRight.position.x = W / 2 - 0.015 - st / 2;

  const innerPane = new THREE.Mesh(
    new THREE.BoxGeometry(W - st * 2 - 0.04, shell.interiorHeight - st * 2, 0.02),
    glassMat
  );
  innerPane.position.set(0, dY, dZ - 0.012);
  const outerHandle = new THREE.Mesh(new THREE.BoxGeometry(0.032, 0.68, 0.048), tealMat);
  outerHandle.position.set(-W / 2 + 0.075, dY, dZ + 0.046);

  doorGroup.add(oTop, oBot, oLeft, oRight, innerPane, outerHandle);
  registerInstrumentPart(root, doorGroup, partsMeta.ich_dual_doors, handles);

  // 3. 4 PERFORATED SHELVES & STABILITY SAMPLES (-X, +Z)
  const shelfGroup = new THREE.Group();
  [0.24, 0.56, 0.88, 1.16].forEach((sy, idx) => {
    const y = shell.interiorBaseY + sy;
    const shelf = new THREE.Mesh(new THREE.BoxGeometry(shell.interiorWidth - 0.06, 0.018, D - 0.18), steelMat);
    shelf.position.set(0, y, 0.02);
    shelfGroup.add(shelf);

    // Blister packs & pharma cartons/vials
    const c1 = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.12, 0.22), idx % 2 === 0 ? whiteBox : blueMat);
    c1.position.set(-0.20, y + 0.07, 0.02);
    const c2 = new THREE.Mesh(new THREE.BoxGeometry(0.20, 0.032, 0.18), cyanMat);
    c2.position.set(0.08, y + 0.028, 0.06);
    const c3 = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.13, 0.22), idx % 2 === 0 ? tealMat : amberMat);
    c3.position.set(0.26, y + 0.075, 0.0);
    shelfGroup.add(c1, c2, c3);
  });
  registerInstrumentPart(root, shelfGroup, partsMeta.ich_shelves_samples, handles);

  // 4. STEAM HUMIDIFIER TANK & REFRIGERATION COIL (+X, +Y)
  const humGroup = new THREE.Group();
  const tankBox = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.14, 0.34), glassMat);
  tankBox.position.set(-0.18, shell.footHeight + 0.11, 0.06);
  const tankWater = new THREE.Mesh(new THREE.BoxGeometry(0.29, 0.085, 0.30), waterMat);
  tankWater.position.set(-0.18, shell.footHeight + 0.085, 0.06);
  const steamPipe = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.28, 10), steelMat);
  steamPipe.position.set(-0.18, shell.footHeight + 0.26, -0.06);
  const refCoil = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.26, 0.09), slateMat);
  refCoil.position.set(0.20, shell.footHeight + 0.26, -0.18);
  humGroup.add(tankBox, tankWater, steamPipe, refCoil);
  registerInstrumentPart(root, humGroup, partsMeta.ich_humidifier_coil, handles);

  // 5. PID CONTROLLER, T/RH SENSOR & ALARM BEACON (+Y)
  const uiGroup = new THREE.Group();
  const bezel = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.155, 0.044), navyMat);
  bezel.position.set(-0.04, shell.headerCenterY, D / 2 + 0.012);
  const lcd = new THREE.Mesh(
    new THREE.PlaneGeometry(0.56, 0.132),
    new THREE.MeshBasicMaterial({ map: createIchScreenTexture() })
  );
  lcd.position.set(-0.04, shell.headerCenterY, D / 2 + 0.036);
  const beacon = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.028, 0.056, 12), beaconMat);
  beacon.position.set(0.36, shell.topY + 0.024, 0.14);
  const probe = new THREE.Mesh(new THREE.CylinderGeometry(0.01, 0.01, 0.20, 8), tealMat);
  probe.position.set(0.32, shell.interiorBaseY + shell.interiorHeight - 0.12, -0.06);
  uiGroup.add(bezel, lcd, beacon, probe);
  registerInstrumentPart(root, uiGroup, partsMeta.ich_pid_controller, handles);

  root.updateMatrixWorld(true);
  const boundingBox = new THREE.Box3().setFromObject(root);
  const triangleCount = countObjectTriangles(root);

  return { root, parts: handles, source: 'procedural', triangleCount, boundingBox };
}
