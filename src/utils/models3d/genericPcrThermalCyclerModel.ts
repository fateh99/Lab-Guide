import * as THREE from 'three';
import type {
  Instrument3DAssembly,
  Instrument3DCameraPreset,
  Instrument3DPartHandle,
  Instrument3DPartMetadata,
} from '../../types/instrument3DModel';
import { countObjectTriangles, registerInstrumentPart } from '../instrument3DGlbLoader';
import {
  buildCoolingLouvers,
  buildPeltierArrayGroup,
  create96WellBlockTexture,
} from './ThermalCyclerBaseHelper';

export const partsMeta: Record<string, Instrument3DPartMetadata> = {
  pcr_chassis_fans: {
    id: 'pcr_chassis_fans',
    nameAr: 'الهيكل الخارجي ومشتت الحرارة ومراوح التبريد',
    nameEn: 'Outer Chassis, Heatsink & Cooling Fans',
    roleAr:
      'هيكل مكتبي مدمج ومدوّر الحواف يضم فتحات تهوية أمامية وجانبية ومشتت حرارة ألمنيوم لتسريع دورات التبريد والتسخين.',
    roleEn:
      'Compact rounded benchtop enclosure housing aluminum heatsink fins and cooling vents enabling fast thermal cycling ramps.',
    specsAr: 'هيكل أبيض/رمادي وكحلي • تبريد مروحي سريع',
    specsEn: 'White/Navy Chassis • Heatsink & Cooling Fans',
    accentHex: '#1E293B',
    explodeOffset: [0, 0, 0],
  },
  pcr_heated_lid: {
    id: 'pcr_heated_lid',
    nameAr: 'الغطاء الساخن المفصلي ومقبض الضغط',
    nameEn: 'Motorized/Hinged Heated Lid & Handle',
    roleAr:
      'غطاء علوي سميك مُسخَّن عند 105 °C بمقبض سحب أمامي يمنع تكثف العينة على أغطية أنابيب PCR أثناء دورات التمسخ الحراري.',
    roleEn:
      'Insulated hinged heated lid (105 °C) with locking front handle preventing sample evaporation and condensation inside PCR tubes.',
    specsAr: 'غطاء ساخن 105 °C • مقبض سحب وإحكام',
    specsEn: '105 °C Heated Lid • Locking Front Handle',
    accentHex: '#0D9488',
    explodeOffset: [0, 0.22, -0.08],
  },
  pcr_96well_plate: {
    id: 'pcr_96well_plate',
    nameAr: 'صفيحة التفاعل ذات الـ 96 بئراً وأغطية الشرائط',
    nameEn: '96-Well PCR Plate & Strip Caps',
    roleAr:
      'صفيحة PCR قياسية بـ 96 بئراً مغطاة بشرائط أغطية ملونة مخصّصة لتحضير عينات التكبير التقليدي والتدرجي.',
    roleEn:
      'Standard 96-well polypropylene PCR reaction plate sealed with color-coded strip caps seated tightly inside the heated block.',
    specsAr: 'صفيحة 96 بئراً • شرائط أغطية ملونة',
    specsEn: '96-Well PCR Plate • Color-Coded Strip Caps',
    accentHex: '#38BDF8',
    explodeOffset: [0, 0.14, 0.16],
  },
  pcr_gradient_block: {
    id: 'pcr_gradient_block',
    nameAr: 'كتلة الألمنيوم المتدرجة حرارياً (96-Well Gradient)',
    nameEn: '96-Well Gradient Aluminum Block',
    roleAr:
      'كتلة ألمنيوم دقيقة التوصيل تتيح تطبيق تدرج حراري أفقي (أزرق ← أصفر ← أحمر) لتحسين حرارة الالتحام (Annealing) في جولة واحدة.',
    roleEn:
      'Precision-milled 96-well aluminum block supporting horizontal thermal gradients (blue-to-red tint) to optimize annealing temperature.',
    specsAr: 'كتلة متدرجة • 12 عموداً × 8 صفوف',
    specsEn: 'Gradient Aluminum Block • 96 Wells',
    accentHex: '#F59E0B',
    explodeOffset: [-0.14, 0.14, 0.0],
  },
  pcr_peltier_array: {
    id: 'pcr_peltier_array',
    nameAr: 'صف عناصر بلتيير الحرارية (Peltier Array)',
    nameEn: 'Peltier Thermoelectric Elements Array',
    roleAr:
      'مصفوفة من عناصر بلتيير الكهروحرارية أسفل الكتلة تتحكم برفع وخفض الحرارة بدقة عالية بين 95 °C و58 °C و72 °C.',
    roleEn:
      'Array of solid-state Peltier thermoelectric modules beneath the block driving rapid accurate heating and active cooling ramps.',
    specsAr: '6 وحدات Peltier • تحكم ±0.1 °C',
    specsEn: '6-Zone Peltier Array • Rapid Ramp Control',
    accentHex: '#06B6D4',
    explodeOffset: [0, 0.08, 0.02],
  },
  pcr_front_screen: {
    id: 'pcr_front_screen',
    nameAr: 'الشاشة اللمسية الأمامية المائلة',
    nameEn: 'Front Gradient Protocol Touchscreen',
    roleAr:
      'شاشة لمس أمامية مائلة تعرض بروتوكول التدوير الحراري الكامل (95 °C / 58 °C / 72 °C — 35 Cycles) وحالة الغطاء الساخن.',
    roleEn:
      'Sloped front touchscreen presenting thermal cycling steps (95 °C / 58 °C / 72 °C — 35 Cycles) and gradient temperature span.',
    specsAr: '95/58/72 °C • 35 دورة • بروتوكول متدرج',
    specsEn: '95/58/72 °C • 35 Cycles • Gradient UI',
    accentHex: '#0284C7',
    explodeOffset: [0, 0.02, 0.22],
  },
};

export const cameraPreset: Instrument3DCameraPreset = {
  viewDirection: [1.80, 1.15, 2.95],
  fovDeg: 36,
  targetHeightFill: 0.65,
  usableHeightMarginFactor: 0.94,
  targetWidthFill: 0.85,
};

function createPcrScreenTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 176;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#071522';
    ctx.fillRect(0, 0, 512, 176);
    ctx.strokeStyle = '#06b6d4';
    ctx.lineWidth = 5;
    ctx.strokeRect(6, 6, 500, 164);

    ctx.fillStyle = '#2dd4bf';
    ctx.font = 'bold 20px ui-monospace, monospace';
    ctx.fillText('GRADIENT PCR • 35 CYCLES', 22, 38);

    ctx.fillStyle = '#f87171';
    ctx.font = 'bold 30px ui-monospace, monospace';
    ctx.fillText('95°C', 24, 98);
    ctx.fillStyle = '#facc15';
    ctx.fillText('58°C', 140, 98);
    ctx.fillStyle = '#4ade80';
    ctx.fillText('72°C', 256, 98);
    ctx.fillStyle = '#38bdf8';
    ctx.fillText('4°C ∞', 372, 98);

    // Step profile graphic
    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(28, 146);
    ctx.lineTo(28, 120);
    ctx.lineTo(120, 120);
    ctx.lineTo(120, 148);
    ctx.lineTo(235, 148);
    ctx.lineTo(235, 132);
    ctx.lineTo(350, 132);
    ctx.lineTo(350, 156);
    ctx.lineTo(476, 156);
    ctx.stroke();
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  return tex;
}

export function build(): Instrument3DAssembly {
  const root = new THREE.Group();
  root.name = 'generic_pcr_thermal_cycler_procedural';
  const handles: Instrument3DPartHandle[] = [];

  const bodyWhite = new THREE.MeshStandardMaterial({
    color: '#eef2f6',
    roughness: 0.4,
    metalness: 0.08,
  });
  const bodyGrey = new THREE.MeshStandardMaterial({
    color: '#cbd5e1',
    roughness: 0.36,
    metalness: 0.35,
  });
  const navyShell = new THREE.MeshStandardMaterial({
    color: '#1b2b42',
    roughness: 0.46,
    metalness: 0.25,
  });
  const tealAccent = new THREE.MeshStandardMaterial({
    color: '#0d9488',
    roughness: 0.32,
    metalness: 0.22,
  });
  const steelMat = new THREE.MeshStandardMaterial({
    color: '#c6d0da',
    roughness: 0.24,
    metalness: 0.85,
  });
  const rubberBlack = new THREE.MeshStandardMaterial({
    color: '#151e29',
    roughness: 0.85,
    metalness: 0.05,
  });

  // ── 1) Outer Chassis, Heatsink & Cooling Fans (fixed) ────────────
  const baseGroup = new THREE.Group();
  baseGroup.name = 'pcr_chassis_fans';

  const footGeo = new THREE.CylinderGeometry(0.032, 0.036, 0.02, 14);
  for (const [fx, fz] of [
    [-0.27, -0.22],
    [0.27, -0.22],
    [-0.27, 0.22],
    [0.27, 0.22],
  ]) {
    const foot = new THREE.Mesh(footGeo, rubberBlack);
    foot.position.set(fx, 0.01, fz);
    baseGroup.add(foot);
  }

  const plinth = new THREE.Mesh(new THREE.BoxGeometry(0.66, 0.09, 0.56), navyShell);
  plinth.position.set(0, 0.065, 0);
  const body = new THREE.Mesh(new THREE.BoxGeometry(0.64, 0.16, 0.50), bodyWhite);
  body.position.set(0, 0.19, -0.02);
  const rearHinge = new THREE.Mesh(new THREE.BoxGeometry(0.58, 0.09, 0.12), navyShell);
  rearHinge.position.set(0, 0.31, -0.21);
  const trim = new THREE.Mesh(new THREE.BoxGeometry(0.65, 0.018, 0.51), tealAccent);
  trim.position.set(0, 0.268, -0.02);
  baseGroup.add(plinth, body, rearHinge, trim);

  // Shared cooling louvers on both sides
  baseGroup.add(
    buildCoolingLouvers({
      x: -0.322,
      yStart: 0.14,
      z: -0.02,
      width: 0.30,
      count: 4,
      spacingY: 0.026,
      rotateY: Math.PI / 2,
    }),
    buildCoolingLouvers({
      x: 0.322,
      yStart: 0.14,
      z: -0.02,
      width: 0.30,
      count: 4,
      spacingY: 0.026,
      rotateY: Math.PI / 2,
    })
  );

  registerInstrumentPart(root, baseGroup, partsMeta.pcr_chassis_fans, handles);

  // ── 2) Hinged Heated Lid & Locking Handle (+Y, -Z) ───────────────
  const lidGroup = new THREE.Group();
  lidGroup.name = 'pcr_heated_lid';

  const lidPivot = new THREE.Group();
  lidPivot.position.set(0, 0.335, -0.18);
  lidPivot.rotation.x = -0.78; // visibly open to show gradient block & strips

  const lidShell = new THREE.Mesh(new THREE.BoxGeometry(0.52, 0.095, 0.34), bodyWhite);
  lidShell.position.set(0, 0.048, 0.17);
  const lidHeatPlate = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.022, 0.26), steelMat);
  lidHeatPlate.position.set(0, -0.008, 0.17);
  const lidAccent = new THREE.Mesh(new THREE.BoxGeometry(0.526, 0.018, 0.12), tealAccent);
  lidAccent.position.set(0, 0.096, 0.18);
  const handle = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.028, 0.042), navyShell);
  handle.position.set(0, 0.048, 0.356);
  lidPivot.add(lidShell, lidHeatPlate, lidAccent, handle);
  lidGroup.add(lidPivot);

  registerInstrumentPart(root, lidGroup, partsMeta.pcr_heated_lid, handles);

  // ── 3) 96-Well PCR Plate & Color Strip Caps (+Y, +Z) ─────────────
  const plateGroup = new THREE.Group();
  plateGroup.name = 'pcr_96well_plate';

  const skirt = new THREE.Mesh(new THREE.BoxGeometry(0.37, 0.026, 0.24), bodyGrey);
  skirt.position.set(0, 0.312, 0.02);
  plateGroup.add(skirt);

  // 8 color-coded PCR strip cap bars across plate
  const stripPalette = ['#06b6d4', '#38bdf8', '#22c55e', '#eab308'];
  for (let i = 0; i < 6; i++) {
    const strip = new THREE.Mesh(
      new THREE.BoxGeometry(0.34, 0.014, 0.022),
      new THREE.MeshStandardMaterial({
        color: stripPalette[i % stripPalette.length],
        roughness: 0.35,
      })
    );
    strip.position.set(0, 0.332, -0.068 + i * 0.036);
    plateGroup.add(strip);
  }

  registerInstrumentPart(root, plateGroup, partsMeta.pcr_96well_plate, handles);

  // ── 4) 96-Well Gradient Aluminum Block (-X, +Y) ──────────────────
  const blockGroup = new THREE.Group();
  blockGroup.name = 'pcr_gradient_block';

  const blockTex = create96WellBlockTexture({ gradientHeatTint: true });
  const blockMesh = new THREE.Mesh(
    new THREE.BoxGeometry(0.40, 0.042, 0.27),
    [
      steelMat,
      steelMat,
      new THREE.MeshBasicMaterial({ map: blockTex }),
      steelMat,
      steelMat,
      steelMat,
    ]
  );
  blockMesh.position.set(0, 0.285, 0.02);
  blockGroup.add(blockMesh);

  registerInstrumentPart(root, blockGroup, partsMeta.pcr_gradient_block, handles);

  // ── 5) Peltier Thermoelectric Elements Array (+Y) ────────────────
  const peltierGroup = new THREE.Group();
  peltierGroup.name = 'pcr_peltier_array';
  peltierGroup.add(
    buildPeltierArrayGroup({
      width: 0.38,
      depth: 0.25,
      y: 0.252,
      zOffset: 0.02,
      leadHex: '#0d9488',
    })
  );
  registerInstrumentPart(root, peltierGroup, partsMeta.pcr_peltier_array, handles);

  // ── 6) Front Gradient Protocol Touchscreen (+Z) ──────────────────
  const uiGroup = new THREE.Group();
  uiGroup.name = 'pcr_front_screen';

  const bezel = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.145, 0.032), navyShell);
  bezel.position.set(0, 0.145, 0.268);
  bezel.rotation.x = -0.52;
  const lcd = new THREE.Mesh(
    new THREE.PlaneGeometry(0.386, 0.118),
    new THREE.MeshBasicMaterial({ map: createPcrScreenTexture() })
  );
  lcd.position.set(0, 0.15, 0.286);
  lcd.rotation.x = -0.52;
  uiGroup.add(bezel, lcd);

  registerInstrumentPart(root, uiGroup, partsMeta.pcr_front_screen, handles);

  // Strict grounding check
  root.updateMatrixWorld(true);
  const preBox = new THREE.Box3().setFromObject(root);
  if (Math.abs(preBox.min.y) > 0.0005) {
    root.position.y -= preBox.min.y;
    root.updateMatrixWorld(true);
  }
  const boundingBox = new THREE.Box3().setFromObject(root);
  const triangleCount = countObjectTriangles(root);

  return { root, parts: handles, source: 'procedural', triangleCount, boundingBox };
}
