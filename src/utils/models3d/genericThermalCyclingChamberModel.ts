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
  tc_heavy_enclosure: {
    id: 'tc_heavy_enclosure',
    nameAr: 'الهيكل الفائق العزل وصمام موازنة الضغط',
    nameEn: 'Heavy-Insulated Enclosure & Pressure Vent',
    roleAr:
      'خزانة صناعية بجدران عزل مضاعفة السماكة باللونين الكحلي والفضي المعدني مع صمام موازنة ضغط يعادل التمدد والتقلص الحراري بين -20 و+60 °C.',
    roleEn:
      'Extra-thick insulated navy-and-silver enclosure fitted with a heated pressure-equalization vent balancing rapid freeze-thaw volume swings.',
    specsAr: 'عزل حراري مضاعف • شريط تحذير بارد/ساخن • صمام موازنة ضغط',
    specsEn: 'Thick Insulation • Ice/Heat Trim • Pressure Vent',
    accentHex: '#1E293B',
    explodeOffset: [0, 0, 0],
  },
  tc_thermal_door: {
    id: 'tc_thermal_door',
    nameAr: 'الباب الحراري الثقيل والنافذة المقاومة للتكثف',
    nameEn: 'Thermal-Break Door & Heated Viewing Window',
    roleAr:
      'باب فائق السماكة بمفصلات ومقابض كبس معدنية ثقيلة وجوانات سيليكون مزدوجة ونافذة زجاجية مسخّنة كهربائياً لمنع التكثف والصقيع.',
    roleEn:
      'Heavy thermal-break door latched by twin compression clamps with dual silicone gaskets and an electrically heated anti-frost window.',
    specsAr: 'نافذة مسخّنة مانعة للصقيع • مقابض كبس ثقيلة • عزل حراري كامل',
    specsEn: 'Heated Anti-Frost Glass • Compression Latch • Dual Seal',
    accentHex: '#38BDF8',
    explodeOffset: [0, 0, 0.44],
  },
  tc_racks_coldchain: {
    id: 'tc_racks_coldchain',
    nameAr: 'شبكة الرفوف وحزم سلسلة التبريد واللقاحات',
    nameEn: 'Stainless Racks & Cold-Chain Test Packs',
    roleAr:
      'رفوف معدنية معزّزة تتحمل الصدمات الحرارية المتكررة وتحمل صناديق لقاحات وحزم سلسلة التبريد وعبوات دراسات التجمد والانصهار.',
    roleEn:
      'Heavy-gauge stainless racks engineered for repeated thermal shock holding vaccine cartons, gel packs, and freeze-thaw drug vials.',
    specsAr: '3 رفوف صناعية معزّزة • حزم سلسلة التبريد • عبوات لقاح',
    specsEn: '3 Heavy Racks • Cold-Chain Packs • Freeze-Thaw Lots',
    accentHex: '#0284C7',
    explodeOffset: [-0.36, 0.0, 0.40],
  },
  tc_evaporator_fan: {
    id: 'tc_evaporator_fan',
    nameAr: 'وحدة المبادل الحراري المزدوج ومروحة التدوير',
    nameEn: 'Heating/Cooling Evaporator & Circulation Fan',
    roleAr:
      'مجموعة داخلية مدمجة تجمع ملفات التبريد المزعّفة وأسلاك التسخين السريع مع مروحة دائرية عالية العزم لتقليص زمن الانتقال الحراري.',
    roleEn:
      'Combined finned refrigeration evaporator, high-wattage heating elements, and high-torque axial fan driving fast temperature ramps.',
    specsAr: 'تبريد + تسخين سريع • مروحة دائرية داخلية • تجانس حراري',
    specsEn: 'Dual Heat/Cool Core • Axial Fan • Rapid Ramp Rate',
    accentHex: '#F97316',
    explodeOffset: [0, 0.24, -0.02],
  },
  tc_cascade_controller: {
    id: 'tc_cascade_controller',
    nameAr: 'الضاغط المتعاقب ووحدة برمجة دورات الحرارة',
    nameEn: 'Cascade Compressor Deck & Cycling Controller',
    roleAr:
      'منظومة ضغط متعاقب سفلية تصل لدرجة -20 °C بسلاسة، مرتبطة بشاشة مبرمجة تعرض منحنى الدورات الحرارية المتكرر (-20 °C ↔ +60 °C).',
    roleEn:
      'Two-stage cascade refrigeration deck driving sub-zero excursions, governed by a programmable controller plotting -20 °C ↔ +60 °C cycles.',
    specsAr: 'منحنى دورات -20 ↔ +60 °C • ضاغط متعاقب • إنذار رحلة حرارية',
    specsEn: '-20 ↔ +60 °C Profile • Cascade Deck • Excursion Log',
    accentHex: '#EA580C',
    explodeOffset: [0.34, 0.14, 0.16],
  },
};

export const cameraPreset: Instrument3DCameraPreset = {
  viewDirection: [1.85, 0.72, 3.12],
  fovDeg: 36,
  targetHeightFill: 0.66,
  usableHeightMarginFactor: 0.94,
  targetWidthFill: 0.85,
};

function createThermalCyclingScreenTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 160;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#09111d';
    ctx.fillRect(0, 0, 512, 160);
    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 4;
    ctx.strokeRect(8, 8, 496, 144);

    // Draw thermal cycling square/ramp wave (-20 <-> +60 C)
    ctx.strokeStyle = '#f97316';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(280, 122);
    ctx.lineTo(312, 48);
    ctx.lineTo(356, 48);
    ctx.lineTo(384, 122);
    ctx.lineTo(428, 122);
    ctx.lineTo(456, 48);
    ctx.lineTo(486, 48);
    ctx.stroke();

    ctx.strokeStyle = '#334155';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(276, 85);
    ctx.lineTo(490, 85);
    ctx.stroke();

    ctx.fillStyle = '#94a3b8';
    ctx.font = 'bold 16px ui-monospace, monospace';
    ctx.fillText('FREEZE–THAW CYCLER', 28, 36);

    ctx.fillStyle = '#38bdf8';
    ctx.font = 'bold 42px ui-monospace, monospace';
    ctx.fillText('-20°C', 28, 88);
    ctx.fillStyle = '#f97316';
    ctx.font = 'bold 28px ui-monospace, monospace';
    ctx.fillText('↔ +60°C', 28, 124);

    ctx.fillStyle = '#cbd5e1';
    ctx.font = 'bold 14px ui-monospace, monospace';
    ctx.fillText('CYCLE 03 / 05  •  RAMP ACTIVE', 28, 146);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  return tex;
}

export function build(): Instrument3DAssembly {
  const root = new THREE.Group();
  root.name = 'generic_thermal_cycling_chamber_procedural';
  const handles: Instrument3DPartHandle[] = [];

  const W = 1.02;
  const H = 1.76;
  const D = 0.84;
  const shell = buildClimaticChamberShell({
    width: W,
    height: H,
    depth: D,
    wallThickness: 0.085, // extra-thick heavy insulation
    baseDeckHeight: 0.28,
    headerHeight: 0.24,
    bodyColor: 0x334155,
    linerColor: 0xcbd5e1,
    frameColor: 0x0f172a,
    accentColor: 0x38bdf8, // ice-blue freeze stripe
    secondaryAccentColor: 0xf97316, // orange heat stripe
  });

  const navyMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.44, metalness: 0.34 });
  const steelMat = new THREE.MeshStandardMaterial({ color: 0xdbe3ec, roughness: 0.22, metalness: 0.86 });
  const slateMat = new THREE.MeshStandardMaterial({ color: 0x475569, roughness: 0.42, metalness: 0.4 });
  const iceMat = new THREE.MeshStandardMaterial({ color: 0x38bdf8, roughness: 0.28, metalness: 0.24 });
  const heatMat = new THREE.MeshStandardMaterial({ color: 0xf97316, roughness: 0.3, metalness: 0.24 });
  const copperMat = new THREE.MeshStandardMaterial({ color: 0xd97706, roughness: 0.28, metalness: 0.82 });
  const rubberMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.92 });
  const whiteBox = new THREE.MeshStandardMaterial({ color: 0xf1f5f9, roughness: 0.36, metalness: 0.04 });
  const glassMat = new THREE.MeshStandardMaterial({
    color: 0xdbeafe,
    transparent: true,
    opacity: 0.32,
    roughness: 0.08,
    depthWrite: false,
  });

  // 1. HEAVY-INSULATED ENCLOSURE & PRESSURE VENT (FIXED)
  const ventPort = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.042, 0.06, 12), steelMat);
  ventPort.position.set(-W / 2 - 0.02, shell.interiorBaseY + shell.interiorHeight * 0.65, 0.0);
  ventPort.rotation.z = Math.PI / 2;
  shell.group.add(ventPort);
  registerInstrumentPart(root, shell.group, partsMeta.tc_heavy_enclosure, handles);

  // 2. THERMAL-BREAK DOOR & HEATED VIEWING WINDOW (+Z)
  const doorGroup = new THREE.Group();
  const dY = shell.interiorBaseY + shell.interiorHeight / 2;
  const dZ = D / 2 + 0.03;
  const dH = shell.interiorHeight;

  const dTop = new THREE.Mesh(new THREE.BoxGeometry(W - 0.02, 0.24, 0.062), steelMat);
  dTop.position.set(0, dY + dH / 2 - 0.12, dZ);
  const dBot = new THREE.Mesh(new THREE.BoxGeometry(W - 0.02, 0.24, 0.062), steelMat);
  dBot.position.set(0, dY - dH / 2 + 0.12, dZ);
  const dL = new THREE.Mesh(new THREE.BoxGeometry(0.22, dH - 0.48, 0.062), steelMat);
  dL.position.set(-W / 2 + 0.12, dY, dZ);
  const dR = dL.clone();
  dR.position.x = W / 2 - 0.12;

  // Heated anti-frost viewing window + subtle perimeter frame
  const winPane = new THREE.Mesh(new THREE.BoxGeometry(W - 0.46, dH - 0.48, 0.024), glassMat);
  winPane.position.set(0, dY, dZ);
  const winFrame = new THREE.Mesh(new THREE.BoxGeometry(W - 0.44, 0.022, 0.064), iceMat);
  winFrame.position.set(0, dY + (dH - 0.48) / 2, dZ);
  const winFrameB = new THREE.Mesh(new THREE.BoxGeometry(W - 0.44, 0.022, 0.064), heatMat);
  winFrameB.position.set(0, dY - (dH - 0.48) / 2, dZ);

  // Heavy industrial compression latch handles
  [-0.18, 0.18].forEach((ly) => {
    const clamp = new THREE.Mesh(new THREE.BoxGeometry(0.052, 0.16, 0.056), navyMat);
    clamp.position.set(-W / 2 + 0.09, dY + ly, dZ + 0.05);
    doorGroup.add(clamp);
  });

  doorGroup.add(dTop, dBot, dL, dR, winPane, winFrame, winFrameB);
  registerInstrumentPart(root, doorGroup, partsMeta.tc_thermal_door, handles);

  // 3. STAINLESS RACKS & COLD-CHAIN TEST PACKS (-X, +Z)
  const rackGroup = new THREE.Group();
  [0.24, 0.60, 0.94].forEach((sy, idx) => {
    const y = shell.interiorBaseY + sy;
    const rack = new THREE.Mesh(new THREE.BoxGeometry(shell.interiorWidth - 0.08, 0.024, D - 0.24), steelMat);
    rack.position.set(0, y, 0.03);
    rackGroup.add(rack);

    // Cold-chain insulated test packs & vaccine cartons
    const gelPack = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.06, 0.28), iceMat);
    gelPack.position.set(-0.18, y + 0.042, 0.04);
    const vaccineBox = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.16, 0.24), idx === 1 ? heatMat : whiteBox);
    vaccineBox.position.set(0.16, y + 0.092, 0.02);
    rackGroup.add(gelPack, vaccineBox);
  });
  registerInstrumentPart(root, rackGroup, partsMeta.tc_racks_coldchain, handles);

  // 4. DUAL HEATING/COOLING EVAPORATOR & CIRCULATION FAN (+Y)
  const evapGroup = new THREE.Group();
  const eY = shell.interiorBaseY + shell.interiorHeight * 0.56;
  const eZ = -D / 2 + 0.16;

  const evapFins = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.34, 0.11), slateMat);
  evapFins.position.set(0, eY, eZ);
  const heatStrip = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.028, 0.032), heatMat);
  heatStrip.position.set(0, eY - 0.19, eZ + 0.04);
  const coldPipe = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.028, 0.032), iceMat);
  coldPipe.position.set(0, eY + 0.19, eZ + 0.04);

  const fanShroud = new THREE.Mesh(new THREE.TorusGeometry(0.115, 0.018, 8, 22), navyMat);
  fanShroud.position.set(0, eY, eZ + 0.075);
  const fanHub = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.024, 12), steelMat);
  fanHub.rotation.x = Math.PI / 2;
  fanHub.position.set(0, eY, eZ + 0.075);
  evapGroup.add(evapFins, heatStrip, coldPipe, fanShroud, fanHub);
  registerInstrumentPart(root, evapGroup, partsMeta.tc_evaporator_fan, handles);

  // 5. CASCADE COMPRESSOR DECK & CYCLING CONTROLLER (+X, +Y)
  const ctrlGroup = new THREE.Group();
  const bezel = new THREE.Mesh(new THREE.BoxGeometry(0.72, 0.175, 0.044), navyMat);
  bezel.position.set(0, shell.headerCenterY, D / 2 + 0.012);
  const lcd = new THREE.Mesh(
    new THREE.PlaneGeometry(0.66, 0.148),
    new THREE.MeshBasicMaterial({ map: createThermalCyclingScreenTexture() })
  );
  lcd.position.set(0, shell.headerCenterY, D / 2 + 0.036);

  // Twin cascade compressor domes in lower deck
  [-0.20, 0.10].forEach((cx) => {
    const comp = new THREE.Mesh(new THREE.CylinderGeometry(0.095, 0.105, 0.18, 16), rubberMat);
    comp.position.set(cx, shell.footHeight + 0.12, -0.06);
    ctrlGroup.add(comp);
  });
  const capCoil = new THREE.Mesh(new THREE.TorusGeometry(0.065, 0.01, 6, 18), copperMat);
  capCoil.rotation.x = Math.PI / 2;
  capCoil.position.set(0.30, shell.footHeight + 0.14, -0.06);

  ctrlGroup.add(bezel, lcd, capCoil);
  registerInstrumentPart(root, ctrlGroup, partsMeta.tc_cascade_controller, handles);

  root.updateMatrixWorld(true);
  const boundingBox = new THREE.Box3().setFromObject(root);
  const triangleCount = countObjectTriangles(root);

  return { root, parts: handles, source: 'procedural', triangleCount, boundingBox };
}
