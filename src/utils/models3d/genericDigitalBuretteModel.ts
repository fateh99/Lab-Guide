import * as THREE from 'three';
import type {
  Instrument3DAssembly,
  Instrument3DCameraPreset,
  Instrument3DPartHandle,
  Instrument3DPartMetadata,
} from '../../types/instrument3DModel';
import { countObjectTriangles, registerInstrumentPart } from '../instrument3DGlbLoader';
import { createTitratorMaterials, createTitratorScreenTexture } from './TitratorBaseHelper';

export const partsMeta: Record<string, Instrument3DPartMetadata> = {
  bur_amber_bottle: {
    id: 'bur_amber_bottle',
    nameAr: 'زجاجة الكاشف الكهرمانية وطوق التثبيت الملولب',
    nameEn: 'Amber Reagent Bottle & Screw Adapter',
    roleAr:
      'تحمي المحاليل القياسية الحساسة للضوء داخل زجاجة كهرمانية داكنة مع عنق ملولب قياسي (GL45) يثبّت السحاحة الرقمية بإحكام.',
    roleEn:
      'Protects light-sensitive reagents inside a dark amber borosilicate bottle crowned with a threaded GL45 screw adapter anchoring the burette.',
    specsAr: 'زجاج كهرماني مانع للضوء • عنق ملولب GL45 • ثبات عمودي',
    specsEn: 'Amber UV-Safe Bottle • GL45 Adapter • Rigid Base',
    accentHex: '#92400E',
    explodeOffset: [0, 0, 0],
  },
  bur_intake_tube: {
    id: 'bur_intake_tube',
    nameAr: 'أنبوب السحب التلسكوبي الداخلي',
    nameEn: 'Telescoping Intake Tube',
    roleAr:
      'يمتد حتى قاع زجاجة الكاشف لسحب السائل دون دخول فقاعات هواء، ويمكن تعديل طوله تلسكوبياً ليناسب أحجام الزجاجات المختلفة.',
    roleEn:
      'Extends smoothly to the bottle floor for bubble-free reagent priming, adjusting telescopically to fit diverse bottle heights.',
    specsAr: 'أنبوب PTFE تلسكوبي • مقاوم للأحماض والمذيبات • منع الفقاعات',
    specsEn: 'Telescoping PTFE Tube • Chemical Resistant • Zero Bubbles',
    accentHex: '#64748B',
    explodeOffset: [-0.46, 0.34, 0],
  },
  bur_barrel_piston: {
    id: 'bur_barrel_piston',
    nameAr: 'أسطوانة القياس الزجاجية والمكبس وصمام إعادة التدوير',
    nameEn: 'Glass Dispensing Barrel, Piston & Recirculation Valve',
    roleAr:
      'قلب القياس الحجمي؛ أسطوانة زجاجية شفافة يتحرك داخلها مكبس محكم الإغلاق مع صمام أمان يعيد السائل إلى الزجاجة عند طرد الفقاعات دون هدر.',
    roleEn:
      'Transparent calibrated glass barrel housing a tight-seal piston plus a recirculation valve that returns reagent during priming without waste.',
    specsAr: 'أسطوانة زجاجية مدرّجة • مكبس محكم • صمام إعادة تدوير',
    specsEn: 'Calibrated Glass Barrel • Seal Piston • Recirculation Valve',
    accentHex: '#0D9488',
    explodeOffset: [0, 0.44, 0],
  },
  bur_motor_lcd: {
    id: 'bur_motor_lcd',
    nameAr: 'رأس المحرك الإلكتروني وشاشة LCD والأزرار',
    nameEn: 'Motorized Control Head & LCD Panel',
    roleAr:
      'يتحكم بحركة المكبس إلكترونياً ويعرض الحجم المصروف بدقة 0.01 mL على شاشة LCD أمامية مدمجة مع أزرار المعايرة والتصفير.',
    roleEn:
      'Drives the motorized dispensing piston and reports exact dispensed volume (0.01 mL) on the integrated angled LCD with tactile keys.',
    specsAr: 'عرض رقمي 0.01 mL • تحكم محرّك إلكتروني • أزرار لمس',
    specsEn: '0.01 mL LCD Readout • Electronic Drive • Tactile Keys',
    accentHex: '#0284C7',
    explodeOffset: [0, 0.62, 0.36],
  },
  bur_discharge_cap: {
    id: 'bur_discharge_cap',
    nameAr: 'فوهة التفريغ القابلة للتعديل وغطاء الأمان',
    nameEn: 'Adjustable Discharge Tube & Anti-Drip Cap',
    roleAr:
      'أنبوب صرف مقوّس قابل للدوران لتوجيه القطرات بدقة نحو الكأس، مزود بغطاء أمان يمنع التنقيط والتبلور أو التبخر عند التوقف.',
    roleEn:
      'Swiveling curved dispensing nozzle aimed neatly into titration vessels, sealed by an anti-drip safety cap preventing crystallization.',
    specsAr: 'دوران حر • غطاء أمان ضد التنقيط • مقاومة كيميائية',
    specsEn: 'Swivel Nozzle • Anti-Drip Cap • Inert Coating',
    accentHex: '#F59E0B',
    explodeOffset: [0.46, 0.30, 0.42],
  },
};

export const cameraPreset: Instrument3DCameraPreset = {
  viewDirection: [1.96, 0.88, 2.86],
  fovDeg: 36,
  targetHeightFill: 0.68,
  usableHeightMarginFactor: 0.94,
  targetWidthFill: 0.86,
};

/**
 * Standalone lazy-loaded procedural 3D model for `generic_digital_burette`.
 * Completely distinct vertical bottle-top silhouette: dark amber bottle, telescoping intake tube,
 * transparent glass barrel + piston, motorized LCD head, and curved discharge nozzle.
 */
export function build(): Instrument3DAssembly {
  const root = new THREE.Group();
  root.name = 'generic_digital_burette_procedural';
  const handles: Instrument3DPartHandle[] = [];
  const mats = createTitratorMaterials();

  // 1. AMBER REAGENT BOTTLE & GL45 SCREW ADAPTER (FIXED, grounded at y = 0)
  const bottleGroup = new THREE.Group();
  const base = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.44, 0.68, 24), mats.amberGlass);
  base.position.set(0, 0.34, 0);
  const shoulder = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.42, 0.24, 24), mats.amberGlass);
  shoulder.position.set(0, 0.80, 0);
  const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.145, 0.16, 0.14, 20), mats.amberGlass);
  neck.position.set(0, 0.99, 0);
  const adapter = new THREE.Mesh(new THREE.CylinderGeometry(0.175, 0.175, 0.10, 20), mats.navy);
  adapter.position.set(0, 1.08, 0);
  const labelBand = new THREE.Mesh(new THREE.CylinderGeometry(0.445, 0.445, 0.24, 24), mats.body);
  labelBand.position.set(0, 0.36, 0);
  bottleGroup.add(base, shoulder, neck, adapter, labelBand);
  registerInstrumentPart(root, bottleGroup, partsMeta.bur_amber_bottle, handles);

  // 2. TELESCOPING PTFE INTAKE TUBE (-X, +Y)
  const intakeGroup = new THREE.Group();
  const upperTube = new THREE.Mesh(
    new THREE.CylinderGeometry(0.028, 0.028, 0.54, 10),
    new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.38 })
  );
  upperTube.position.set(0, 0.80, 0);
  const lowerTube = new THREE.Mesh(
    new THREE.CylinderGeometry(0.02, 0.02, 0.48, 10),
    new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.4 })
  );
  lowerTube.position.set(0, 0.32, 0);
  intakeGroup.add(upperTube, lowerTube);
  registerInstrumentPart(root, intakeGroup, partsMeta.bur_intake_tube, handles);

  // 3. GLASS DISPENSING BARREL, PISTON & RECIRCULATION VALVE (+Y)
  const barrelGroup = new THREE.Group();
  const barrelBase = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, 0.08, 20), mats.slate);
  barrelBase.position.set(0, 1.17, 0);
  const glassBarrel = new THREE.Mesh(new THREE.CylinderGeometry(0.145, 0.145, 0.48, 22), mats.glass);
  glassBarrel.position.set(0, 1.44, 0);
  const piston = new THREE.Mesh(new THREE.CylinderGeometry(0.125, 0.125, 0.12, 20), mats.teal);
  piston.position.set(0, 1.36, 0);
  const valveKnob = new THREE.Mesh(new THREE.CylinderGeometry(0.056, 0.056, 0.10, 12), mats.amber);
  valveKnob.rotation.z = Math.PI / 2;
  valveKnob.position.set(-0.22, 1.24, 0);
  barrelGroup.add(barrelBase, glassBarrel, piston, valveKnob);
  registerInstrumentPart(root, barrelGroup, partsMeta.bur_barrel_piston, handles);

  // 4. MOTORIZED CONTROL HEAD & INTEGRATED LCD (+Y, +Z)
  const headGroup = new THREE.Group();
  const housing = new THREE.Mesh(new THREE.BoxGeometry(0.44, 0.30, 0.40), mats.navy);
  housing.position.set(0, 1.82, 0.02);
  const accentTop = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.04, 0.42), mats.blue);
  accentTop.position.set(0, 1.98, 0.02);
  const screen = new THREE.Mesh(
    new THREE.PlaneGeometry(0.36, 0.15),
    new THREE.MeshBasicMaterial({
      map: createTitratorScreenTexture({
        title: 'BOTTLE-TOP BURETTE',
        reading: '12.45 mL',
        subtitle: '0.01 mL STEP • READY',
        accentHex: '#0284c7',
        curveType: 'burette',
      }),
    })
  );
  screen.position.set(0, 1.84, 0.225);
  headGroup.add(housing, accentTop, screen);
  registerInstrumentPart(root, headGroup, partsMeta.bur_motor_lcd, handles);

  // 5. ADJUSTABLE DISCHARGE TUBE & ANTI-DRIP CAP (+X, +Z)
  const dispGroup = new THREE.Group();
  const spoutCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0.18, 1.22, 0.04),
    new THREE.Vector3(0.48, 1.26, 0.24),
    new THREE.Vector3(0.56, 1.06, 0.36),
  ]);
  const spout = new THREE.Mesh(new THREE.TubeGeometry(spoutCurve, 14, 0.028, 10, false), mats.steel);
  const antiDripCap = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.036, 0.09, 12), mats.amber);
  antiDripCap.position.set(0.56, 1.01, 0.36);
  dispGroup.add(spout, antiDripCap);
  registerInstrumentPart(root, dispGroup, partsMeta.bur_discharge_cap, handles);

  root.updateMatrixWorld(true);
  const boundingBox = new THREE.Box3().setFromObject(root);
  const triangleCount = countObjectTriangles(root);

  return { root, parts: handles, source: 'procedural', triangleCount, boundingBox };
}
