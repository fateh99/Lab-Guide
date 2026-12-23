import * as THREE from 'three';
import type {
  Instrument3DAssembly,
  Instrument3DCameraPreset,
  Instrument3DPartHandle,
  Instrument3DPartMetadata,
} from '../../types/instrument3DModel';
import { countObjectTriangles, registerInstrumentPart } from '../instrument3DGlbLoader';
import {
  createDosingBuretteGroup,
  createTitrationBeakerGroup,
  createTitratorBaseGroup,
  createTitratorMaterials,
  createTitratorScreenTexture,
} from './TitratorBaseHelper';

export const partsMeta: Record<string, Instrument3DPartMetadata> = {
  photo_base_stirrer: {
    id: 'photo_base_stirrer',
    nameAr: 'الهيكل الرئيسي وحامل المحرّك المغناطيسي',
    nameEn: 'Main Base & Stirrer Stand',
    roleAr:
      'يوفر قاعدة ثابتة للمعايرة اللونية الضوئية مع محرّك مغناطيسي وحامل يثبّت المسبار البصري DP5 داخل المحلول الملون.',
    roleEn:
      'Provides a vibration-free base with magnetic stirrer supporting the immersed DP5 optical phototrode during colorimetric titrations.',
    specsAr: 'قاعدة معايرة بصرية • محرّك مغناطيسي • عزل ضوئي محيط',
    specsEn: 'Photometric Stand • Magnetic Stirrer • Stable Deck',
    accentHex: '#64748B',
    explodeOffset: [0, 0, 0],
  },
  photo_dosing_burette: {
    id: 'photo_dosing_burette',
    nameAr: 'وحدة السحاحة الآلية والحاقن',
    nameEn: 'Motorized Dosing Drive & Reagent Bottle',
    roleAr:
      'تضيف الكاشف المعاير بدقة ميكرولترية لتوليد تغيّر لوني حاد يرصده المسبار البصري لحظياً دون اعتماد على العين البشرية.',
    roleEn:
      'Delivers precise microliter aliquots of titrant to induce sharp colorimetric transitions captured objectively by the DP5 phototrode.',
    specsAr: 'دقة حقن عالية • أسطوانة زجاجية • زجاجة كهرمانية',
    specsEn: 'High-Precision Drive • Glass Burette • Amber Bottle',
    accentHex: '#F59E0B',
    explodeOffset: [-0.62, 0.42, 0.04],
  },
  photo_dp5_probe: {
    id: 'photo_dp5_probe',
    nameAr: 'المسبار اللوني البصري (DP5) مع الكابل الليفي',
    nameEn: 'Optical Immersion Probe (DP5) & Fiber Cable',
    roleAr:
      'مسبار ضوئي غاطس يمرّر الضوء عبر نافذة عبور في طرفه السفلي خلال المحلول ويرسل التغيّر اللوني بكابل ليفي ضوئي مزدوج إلى المحول البصري.',
    roleEn:
      'Submersible DP5 phototrode featuring a notched optical transmission tip linked via dual fiber-optic cables to the wavelength selector.',
    specsAr: 'مسبار DP5 غاطس • نافذة عبور ضوئية • كابل ليفي مزدوج',
    specsEn: 'DP5 Phototrode • Optical Tip Window • Dual Fiber Cable',
    accentHex: '#EC4899',
    explodeOffset: [0, 0.56, 0.24],
  },
  photo_beaker_sample: {
    id: 'photo_beaker_sample',
    nameAr: 'كأس التفاعل والمحلول الملوّن',
    nameEn: 'Reaction Beaker & Sample Solution',
    roleAr:
      'يحتضن محلول العينة مع الكاشف اللوني (Indicator) ليتحول لونه تدريجياً عند نقطة التكافؤ أمام نافذة المسبار الضوئي.',
    roleEn:
      'Contains the sample and colorimetric indicator whose absorbance shifts sharply across the optical window at the equivalence point.',
    specsAr: 'زجاج نقي • محلول ملون بكاشف • قضيب تحريك PTFE',
    specsEn: 'Borosilicate Vessel • Indicator Solution • Stir Bar',
    accentHex: '#F472B6',
    explodeOffset: [0, 0.06, 0.62],
  },
  photo_optical_module: {
    id: 'photo_optical_module',
    nameAr: 'المحول الضوئي واختيار الطول الموجي مع الشاشة',
    nameEn: 'Optical Wavelength Module & Display',
    roleAr:
      'يتيح اختيار الطول الموجي المناسب للون الكاشف (مثل 520 أو 590 nm) ويعرض منحنى النفاذية الضوئية (mV / %T) لتحديد نقطة النهاية.',
    roleEn:
      'Selects the optimal LED/filter wavelength matching the indicator dye (e.g., 520–660 nm) and displays real-time photometric transition curves.',
    specsAr: 'اختيار طول موجي nm • كاشف ضوئي سريع • عرض %T / Abs',
    specsEn: 'Selectable Wavelength • Fast Photodiode • Live %T Plot',
    accentHex: '#0D9488',
    explodeOffset: [0.60, 0.44, 0.06],
  },
};

export const cameraPreset: Instrument3DCameraPreset = {
  viewDirection: [1.96, 1.04, 2.98],
  fovDeg: 36,
  targetHeightFill: 0.66,
  usableHeightMarginFactor: 0.94,
  targetWidthFill: 0.86,
};

export function build(): Instrument3DAssembly {
  const root = new THREE.Group();
  root.name = 'generic_photometric_titrator_procedural';
  const handles: Instrument3DPartHandle[] = [];
  const mats = createTitratorMaterials();

  // 1. BASE & STIRRER STAND (FIXED)
  registerInstrumentPart(root, createTitratorBaseGroup(mats, mats.amber), partsMeta.photo_base_stirrer, handles);

  // 2. DOSING BURETTE & AMBER BOTTLE (-X, +Y)
  registerInstrumentPart(root, createDosingBuretteGroup(mats, mats.amber), partsMeta.photo_dosing_burette, handles);

  // 3. DP5 OPTICAL IMMERSION PHOTOTRODE & DUAL FIBER CABLE (+Y, +Z)
  const probeGroup = new THREE.Group();
  const armBar = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.06, 0.44), mats.navy);
  armBar.position.set(-0.04, 0.84, -0.02);
  // Stainless steel immersion probe body ending in unmistakable open optical transmission slot + tiny mirror tip
  const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.36, 14), mats.steel);
  shaft.position.set(-0.04, 0.68, 0.14);
  const windowGlow = new THREE.Mesh(
    new THREE.BoxGeometry(0.024, 0.072, 0.024),
    new THREE.MeshStandardMaterial({
      color: 0xf472b6,
      emissive: 0xec4899,
      emissiveIntensity: 0.85,
      roughness: 0.2,
    })
  );
  windowGlow.position.set(-0.04, 0.47, 0.14);
  const tipCap = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.028, 0.032, 12), mats.steel);
  tipCap.position.set(-0.04, 0.42, 0.14);

  // Dual black fiber-optic cables arching from top of probe over to side optical module
  [-0.015, 0.015].forEach((zOff) => {
    const fiberCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.04, 0.88, 0.14 + zOff),
      new THREE.Vector3(0.24, 1.02, 0.10 + zOff),
      new THREE.Vector3(0.56, 0.66, 0.12 + zOff),
    ]);
    probeGroup.add(new THREE.Mesh(new THREE.TubeGeometry(fiberCurve, 14, 0.012, 8, false), mats.rubber));
  });
  probeGroup.add(armBar, shaft, windowGlow, tipCap);
  registerInstrumentPart(root, probeGroup, partsMeta.photo_dp5_probe, handles);

  // 4. REACTION BEAKER WITH SUBTLE TINTED INDICATOR SOLUTION (+Z)
  registerInstrumentPart(root, createTitrationBeakerGroup(mats, 0xf472b6), partsMeta.photo_beaker_sample, handles);

  // 5. OPTICAL WAVELENGTH MODULE & DISPLAY (+X, +Y)
  const optGroup = new THREE.Group();
  const box = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.42, 0.34), mats.navy);
  box.position.set(0.58, 0.46, 0.10);
  const dial = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.075, 0.055, 16), mats.amber);
  dial.rotation.x = Math.PI / 2;
  dial.position.set(0.84, 0.56, 0.28);
  const screen = new THREE.Mesh(
    new THREE.PlaneGeometry(0.56, 0.22),
    new THREE.MeshBasicMaterial({
      map: createTitratorScreenTexture({
        title: 'DP5 PHOTOTRODE • 590 nm',
        reading: '68.4 %T',
        subtitle: 'COLORIMETRIC ENDPOINT',
        accentHex: '#f472b6',
        curveType: 'photometric',
      }),
    })
  );
  screen.position.set(0.54, 0.44, 0.275);
  optGroup.add(box, dial, screen);
  registerInstrumentPart(root, optGroup, partsMeta.photo_optical_module, handles);

  root.updateMatrixWorld(true);
  const boundingBox = new THREE.Box3().setFromObject(root);
  const triangleCount = countObjectTriangles(root);

  return { root, parts: handles, source: 'procedural', triangleCount, boundingBox };
}
