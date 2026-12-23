import * as THREE from 'three';
import type {
  Instrument3DAssembly,
  Instrument3DCameraPreset,
  Instrument3DPartHandle,
  Instrument3DPartMetadata,
} from '../../types/instrument3DModel';
import { countObjectTriangles, registerInstrumentPart } from '../instrument3DGlbLoader';
import {
  createBenchMeterConsole,
  createBenchMeterMaterials,
  createElectrodeArmGroup,
  createSampleBeaker,
} from './BenchMeterBaseHelper';

export const partsMeta: Record<string, Instrument3DPartMetadata> = {
  ise_console_stirrer: {
    id: 'ise_console_stirrer',
    nameAr: 'الهيكل الرئيسي وقاعدة التحريك المغناطيسي',
    nameEn: 'Main Console & Magnetic Stirrer Pad',
    roleAr:
      'يقيس تركيز أيونات محددة (مثل F⁻, Na⁺, Cl⁻, NO₃⁻) عبر منحنى إضافة قياسية، ويدمج قاعدة تحريك مغناطيسي للحفاظ على ثبات طبقة الانتشار الأيوني.',
    roleEn:
      'Determines specific ion concentrations (F⁻, Na⁺, Cl⁻, NO₃⁻) via standard-addition curves above an integrated flat magnetic stirrer pad.',
    specsAr: 'وحدة نيلية/عنبري • تحريك مغناطيسي • عرض ppm / mV',
    specsEn: 'Indigo/Amber Console • Stirrer Pad • ppm / mV Readout',
    accentHex: '#F59E0B',
    explodeOffset: [0, 0, 0],
  },
  ise_dual_arm: {
    id: 'ise_dual_arm',
    nameAr: 'ذراع الأقطاب المزدوج وحامل الكابلات',
    nameEn: 'Dual Electrode Arm & Connectors',
    roleAr:
      'يحمل القطب الانتقائي للأيونات والقطب المرجعي ثنائي الوصلة معاً في مستوى متساوٍ داخل الكأس.',
    roleEn:
      'Suspends both the dark ion-selective sensing electrode and separate double-junction reference electrode side-by-side.',
    specsAr: 'حامل مزدوج • كابلات معزولة • ارتفاع مضبوط',
    specsEn: 'Dual Holder • Shielded Leads • Precision Clamp',
    accentHex: '#64748B',
    explodeOffset: [0.56, 0.44, 0.04],
  },
  ise_sensing_probe: {
    id: 'ise_sensing_probe',
    nameAr: 'القطب الانتقائي للأيونات بغشائه الصلب/السائل',
    nameEn: 'Ion-Selective Electrode (ISE) Body & Membrane Tip',
    roleAr:
      'جسم داكن مقاوم للمذيبات ينتهي بغشاء بلوري صلب أو سائل انتقائي يسمح بمرور الأيون المستهدف فقط وتوليد جهد لوغاريتمي.',
    roleEn:
      'Dark epoxy sensing body capped with a solid-state crystal or liquid ion-exchange membrane generating Nernstian response strictly to the target ion.',
    specsAr: 'جسم إيبوكسي داكن • غشاء انتقائي • حساسية ppm/ppb',
    specsEn: 'Dark Epoxy Body • Selective Membrane • ppm/ppb Range',
    accentHex: '#6366F1',
    explodeOffset: [0, 0.56, 0.30],
  },
  ise_reference_electrode: {
    id: 'ise_reference_electrode',
    nameAr: 'القطب المرجعي ثنائي الوصلة',
    nameEn: 'Double-Junction Reference Electrode',
    roleAr:
      'يوفّر جهداً مرجعياً مستقراً تماماً ويمنع تلوّث محلول العينة بأيونات ملء الوصلة الداخلية.',
    roleEn:
      'Maintains a rock-solid reference potential while isolating sample ions from inner-filling electrolyte contamination.',
    specsAr: 'وصلة مزدوجة • ثبات جهد عالٍ • إعادة تعبئة سهلة',
    specsEn: 'Double Junction • Low Drift • Refillable Fill Port',
    accentHex: '#F59E0B',
    explodeOffset: [-0.36, 0.48, 0.14],
  },
  ise_beaker_stirbar: {
    id: 'ise_beaker_stirbar',
    nameAr: 'كأس التفاعل وقضيب التحريك المغناطيسي',
    nameEn: 'Sample Beaker & PTFE Stir Bar',
    roleAr:
      'يمزج العينة مع محلول ضبط القوة الأيونية (ISA) بشكل متجانس طوال قياس الجهد الكهربائي.',
    roleEn:
      'Holds the sample blended with Ionic Strength Adjuster (ISA) under steady magnetic stirring for drift-free mV readings.',
    specsAr: 'كأس بوروسيليكات • قضيب تحريك PTFE • خلط متجانس',
    specsEn: 'Borosilicate Beaker • PTFE Stir Bar • ISA Mixing',
    accentHex: '#0EA5E9',
    explodeOffset: [0, 0.06, 0.62],
  },
};

export const cameraPreset: Instrument3DCameraPreset = {
  viewDirection: [1.96, 1.06, 2.98],
  fovDeg: 36,
  targetHeightFill: 0.66,
  usableHeightMarginFactor: 0.94,
  targetWidthFill: 0.86,
};

export function build(): Instrument3DAssembly {
  const root = new THREE.Group();
  root.name = 'generic_ise_meter_procedural';
  const handles: Instrument3DPartHandle[] = [];
  const mats = createBenchMeterMaterials();

  // 1. INDIGO/AMBER CONSOLE + INTEGRATED MAGNETIC STIRRER PAD (FIXED)
  registerInstrumentPart(
    root,
    createBenchMeterConsole(
      mats,
      mats.indigo,
      mats.amber,
      {
        title: 'ISE ION ANALYZER • F⁻/Na⁺',
        reading: '142 ppm',
        subtitle: '-84.2 mV • STD ADDITION',
        accentHex: '#f59e0b',
        drawMiniLine: true,
      },
      true
    ),
    partsMeta.ise_console_stirrer,
    handles
  );

  // 2. DUAL ELECTRODE ARM (+X, +Y)
  registerInstrumentPart(root, createElectrodeArmGroup(mats, mats.amber, true), partsMeta.ise_dual_arm, handles);

  // 3. DARK ION-SELECTIVE ELECTRODE + MEMBRANE TIP (+Y, +Z)
  const iseGroup = new THREE.Group();
  const body = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.032, 0.48, 16), mats.navy);
  body.position.set(0.52, 0.64, 0.10);
  const tipRing = new THREE.Mesh(new THREE.CylinderGeometry(0.034, 0.028, 0.055, 16), mats.amber);
  tipRing.position.set(0.52, 0.39, 0.10);
  const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.036, 0.08, 14), mats.indigo);
  cap.position.set(0.52, 0.90, 0.10);
  iseGroup.add(body, tipRing, cap);
  registerInstrumentPart(root, iseGroup, partsMeta.ise_sensing_probe, handles);

  // 4. DOUBLE-JUNCTION REFERENCE ELECTRODE (-X, +Y)
  const refGroup = new THREE.Group();
  const refBody = new THREE.Mesh(new THREE.CylinderGeometry(0.026, 0.026, 0.48, 14), mats.glass);
  refBody.position.set(0.68, 0.64, 0.10);
  const innerRef = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.36, 10), mats.slate);
  innerRef.position.set(0.68, 0.62, 0.10);
  const refCap = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.08, 14), mats.amber);
  refCap.position.set(0.68, 0.90, 0.10);
  refGroup.add(refBody, innerRef, refCap);
  registerInstrumentPart(root, refGroup, partsMeta.ise_reference_electrode, handles);

  // 5. BEAKER & PTFE STIR BAR (+Z)
  registerInstrumentPart(root, createSampleBeaker(mats, 0x818cf8, 0.60, 0.10, true), partsMeta.ise_beaker_stirbar, handles);

  root.updateMatrixWorld(true);
  const boundingBox = new THREE.Box3().setFromObject(root);
  const triangleCount = countObjectTriangles(root);

  return { root, parts: handles, source: 'procedural', triangleCount, boundingBox };
}
