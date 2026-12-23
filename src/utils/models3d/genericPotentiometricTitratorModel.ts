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
  pot_base_stirrer: {
    id: 'pot_base_stirrer',
    nameAr: 'الهيكل الرئيسي والمحرّك المغناطيسي المدمج',
    nameEn: 'Main Controller & Stirrer Stand Base',
    roleAr:
      'ينظّم عمليات المعايرة الجهدية ويدمج محرّكاً مغناطيسياً ثابت السرعة أسفل الكأس لضمان تجانس التفاعل أثناء إضافة المعاير.',
    roleEn:
      'Coordinates automated potentiometric titrations while providing an integrated variable-speed magnetic stirrer beneath the reaction vessel.',
    specsAr: 'وحدة تحكم آلية • محرك مغناطيسي مدمج • حامل أقطاب رأسي',
    specsEn: 'Auto-Titrator Base • Magnetic Stirrer • Stand Post',
    accentHex: '#64748B',
    explodeOffset: [0, 0, 0],
  },
  pot_dosing_burette: {
    id: 'pot_dosing_burette',
    nameAr: 'وحدة التوزيع الآلية وأسطوانة السحاحة مع زجاجة الكاشف',
    nameEn: 'Motorized Dosing Drive, Burette & Reagent Bottle',
    roleAr:
      'تضخ حجماً ميكروليترياً دقيقاً من المحلول القياسي عبر مكبس آلي وأسطوانة زجاجية مدرّجة موصولة بزجاجة الكاشف الكهرمانية.',
    roleEn:
      'Delivers microliter titrant increments via a precision motorized piston inside a graduated glass burette fed by an amber reagent bottle.',
    specsAr: 'دقة حقن عالية • أسطوانة زجاجية 20 mL • زجاجة كهرمانية',
    specsEn: 'Microliter Dosing • 20 mL Glass Barrel • Amber Bottle',
    accentHex: '#F59E0B',
    explodeOffset: [-0.62, 0.42, 0.04],
  },
  pot_beaker_stirbar: {
    id: 'pot_beaker_stirbar',
    nameAr: 'كأس المعايرة الزجاجي وقضيب التحريك',
    nameEn: 'Titration Beaker & PTFE Stir Bar',
    roleAr:
      'يحتضن محلول العينة القياسي مع قضيب تحريك مغلف بالـ PTFE الخامل لمزج كل قطرة معاير فوراً داخل الكأس.',
    roleEn:
      'Holds the analytical sample solution with an inert PTFE-coated stir bar ensuring instantaneous homogeneous mixing upon each dose.',
    specsAr: 'زجاج بوروسيليكات • قضيب تحريك PTFE • خلط فوري',
    specsEn: 'Borosilicate Beaker • PTFE Stir Bar • Rapid Mixing',
    accentHex: '#0EA5E9',
    explodeOffset: [0, 0.06, 0.62],
  },
  pot_electrode_arm: {
    id: 'pot_electrode_arm',
    nameAr: 'حامل الأقطاب (قطب pH/mV وحساس Pt1000 وفوهة الحقن)',
    nameEn: 'Electrode Arm, Glass Electrode, Temp Sensor & Dosing Tip',
    roleAr:
      'يثبّت قطب الزجاج الحساس للجهد (pH/mV) وحساس الحرارة Pt1000 وفوهة الحقن الدقيقة في موضع مثالي داخل محلول العينة.',
    roleEn:
      'Holds the combined glass pH/mV sensing electrode, Pt1000 temperature compensation probe, and precision anti-diffusion dosing tip inside the beaker.',
    specsAr: 'قطب زجاج pH/mV • حساس Pt1000 • فوهة حقن دقيقة',
    specsEn: 'Glass pH/mV Probe • Pt1000 Sensor • Dosing Tip',
    accentHex: '#0D9488',
    explodeOffset: [0, 0.56, 0.24],
  },
  pot_touch_terminal: {
    id: 'pot_touch_terminal',
    nameAr: 'شاشة اللمس ووحدة عرض المنحنى',
    nameEn: 'Touchscreen Terminal',
    roleAr:
      'تعرض منحنى المعايرة الجهدي المميز على شكل حرف S (mV مقابل mL) وتحدد نقطة التكافؤ تلقائياً بالمشتقة الأولى.',
    roleEn:
      'Displays live S-shaped potentiometric titration curves (mV vs. mL) and automatically pinpoints equivalence points via first-derivative analysis.',
    specsAr: 'منحنى mV / mL حي • كشف نقطة التكافؤ • حفظ الطرق',
    specsEn: 'Live mV/mL Curve • Auto Equivalence • Method Storage',
    accentHex: '#14B8A6',
    explodeOffset: [0.58, 0.14, 0.52],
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
  root.name = 'generic_potentiometric_titrator_procedural';
  const handles: Instrument3DPartHandle[] = [];
  const mats = createTitratorMaterials();

  // 1. BASE & STIRRER STAND (FIXED)
  registerInstrumentPart(root, createTitratorBaseGroup(mats, mats.teal), partsMeta.pot_base_stirrer, handles);

  // 2. DOSING BURETTE & AMBER BOTTLE (-X, +Y)
  registerInstrumentPart(root, createDosingBuretteGroup(mats, mats.teal), partsMeta.pot_dosing_burette, handles);

  // 3. BEAKER & STIR BAR (+Z)
  registerInstrumentPart(root, createTitrationBeakerGroup(mats, 0xbae6fd), partsMeta.pot_beaker_stirbar, handles);

  // 4. ELECTRODE ARM + GLASS pH/mV ELECTRODE + Pt1000 + DOSING TIP (+Y, +Z)
  const armGroup = new THREE.Group();
  const armBar = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.06, 0.44), mats.navy);
  armBar.position.set(-0.04, 0.84, -0.02);
  // Glass pH/mV electrode with signature blue cap
  const phBody = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.024, 0.46, 12), mats.glass);
  phBody.position.set(-0.04, 0.66, 0.14);
  const phBulb = new THREE.Mesh(new THREE.SphereGeometry(0.026, 10, 10), mats.blue);
  phBulb.position.set(-0.04, 0.42, 0.14);
  const phCap = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.028, 0.08, 12), mats.blue);
  phCap.position.set(-0.04, 0.90, 0.14);
  // Pt1000 steel temperature sensor
  const tempRod = new THREE.Mesh(new THREE.CylinderGeometry(0.011, 0.011, 0.42, 8), mats.steel);
  tempRod.position.set(0.06, 0.68, 0.12);
  // Dosing tip
  const tip = new THREE.Mesh(new THREE.CylinderGeometry(0.01, 0.005, 0.34, 8), mats.teal);
  tip.position.set(-0.12, 0.68, 0.14);
  armGroup.add(armBar, phBody, phBulb, phCap, tempRod, tip);
  registerInstrumentPart(root, armGroup, partsMeta.pot_electrode_arm, handles);

  // 5. TOUCHSCREEN TERMINAL (+X, +Z)
  const termGroup = new THREE.Group();
  const pivot = new THREE.Group();
  pivot.position.set(0.58, 0.46, 0.24);
  pivot.rotation.x = -0.34;
  const body = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.34, 0.08), mats.navy);
  const screen = new THREE.Mesh(
    new THREE.PlaneGeometry(0.60, 0.22),
    new THREE.MeshBasicMaterial({
      map: createTitratorScreenTexture({
        title: 'POTENTIOMETRIC • mV/mL',
        reading: 'EP: 8.42 mL',
        subtitle: 'pH 7.02 • Pt1000 25.0 °C',
        accentHex: '#14b8a6',
        curveType: 'potentiometric',
      }),
    })
  );
  screen.position.z = 0.044;
  pivot.add(body, screen);
  termGroup.add(pivot);
  registerInstrumentPart(root, termGroup, partsMeta.pot_touch_terminal, handles);

  root.updateMatrixWorld(true);
  const boundingBox = new THREE.Box3().setFromObject(root);
  const triangleCount = countObjectTriangles(root);

  return { root, parts: handles, source: 'procedural', triangleCount, boundingBox };
}
