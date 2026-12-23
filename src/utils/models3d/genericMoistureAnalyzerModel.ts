import * as THREE from 'three';
import type {
  Instrument3DAssembly,
  Instrument3DCameraPreset,
  Instrument3DPartHandle,
  Instrument3DPartMetadata,
} from '../../types/instrument3DModel';
import { countObjectTriangles, registerInstrumentPart } from '../instrument3DGlbLoader';
import {
  addLevelingFeet,
  addSpiritBubbleLevel,
  createBalanceMaterials,
  createBalanceScreenTexture,
  createWeighCellGroup,
} from './BalanceBaseHelper';

export const partsMeta: Record<string, Instrument3DPartMetadata> = {
  moist_base_cell: {
    id: 'moist_base_cell',
    nameAr: 'قاعدة الميزان وخلية الوزن',
    nameEn: 'Moisture Balance Base & Weigh Cell',
    roleAr:
      'تجمع بين خلية وزن دقيقة تقيس فقد الكتلة أثناء التجفيف باستمرار وحجرة تسخين معزولة حرارياً لحماية الإلكترونيات.',
    roleEn:
      'Combines a continuous-reading precision weigh cell measuring drying mass loss with a heat-isolated sample bay shielding electronics.',
    specsAr: 'حساسية 0.001% LOD • عزل حراري • مراقبة مستمرة للكتلة',
    specsEn: '0.001% LOD Readability • Thermal Barrier • Live Mass Track',
    accentHex: '#64748B',
    explodeOffset: [0, 0, 0],
  },
  moist_heating_lid: {
    id: 'moist_heating_lid',
    nameAr: 'غطاء التسخين المفصلي',
    nameEn: 'Hinged Heating Lid',
    roleAr:
      'غطاء علوي مفصلي يشبه الصدفة يفتح للأعلى لتسهيل وضع وإزالة صحن العينة، ويغلق بإحكام لتوزيع الحرارة بشكل متجانس فوق العينة.',
    roleEn:
      'Clamshell hinged heating hood swinging smoothly upward for ergonomic pan loading and sealing evenly over the sample during drying.',
    specsAr: 'فتح مفصلي صدفي • نافذة فحص حراري • مقبض بارد الملمس',
    specsEn: 'Clamshell Hinge • Viewing Slot • Cool-Touch Handle',
    accentHex: '#1E293B',
    explodeOffset: [0, 0.58, -0.08],
  },
  moist_halogen_lamp: {
    id: 'moist_halogen_lamp',
    nameAr: 'مصباح الهالوجين الحلقي والعاكس الحراري',
    nameEn: 'Halogen Ring Lamp & Reflector',
    roleAr:
      'يولّد تسخيناً سريعاً ومتساوياً بالأشعة تحت الحمراء عبر مصباح هالوجين حلقي وعاكس ذهبي/فولاذي لتبخير الرطوبة خلال دقائق قليلة.',
    roleEn:
      'Circular halogen radiator and mirror reflector delivering fast, uniform infrared heating (up to 200 °C) to evaporate sample moisture rapidly.',
    specsAr: 'مصباح هالوجين حلقي • نطاق 50–200 °C • عاكس حراري متجانس',
    specsEn: 'Ring Halogen Heater • 50–200 °C • Uniform Reflector',
    accentHex: '#F59E0B',
    explodeOffset: [0, 0.42, 0.14],
  },
  moist_sample_pan: {
    id: 'moist_sample_pan',
    nameAr: 'صحن العينة الألمنيوم وحامل الرفع',
    nameEn: 'Sample Pan & Handler Bracket',
    roleAr:
      'صحن دائري مسطح من الألمنيوم الخفيف يوزّع العينة كطبقة رقيقة لسرعة التجفيف، مع حامل معدني يسهّل رفعه بأمان دون لمسه ساخناً.',
    roleEn:
      'Shallow disposable aluminum sample dish spreading powder/liquid samples into a thin drying layer, seated on a safe cool-lift handler fork.',
    specsAr: 'صحن ألمنيوم Ø 90 mm • طبقة تجفيف رقيقة • حامل رفع آمن',
    specsEn: 'Ø 90 mm Aluminum Pan • Thin Drying Layer • Lift Handler',
    accentHex: '#0D9488',
    explodeOffset: [0, 0.24, 0.48],
  },
  moist_lcd_monitor: {
    id: 'moist_lcd_monitor',
    nameAr: 'وحدة الشاشة الأمامية ومنحنى التجفيف',
    nameEn: 'LCD Drying Monitor',
    roleAr:
      'تعرض نسبة الرطوبة المئوية (%MC) ودرجة الحرارة الحالية ومنحنى التجفيف اللحظي حتى الوصول لنقطة الثبات الوزني التلقائية.',
    roleEn:
      'Displays real-time moisture percentage (%MC), heater temperature, and live exponential drying curve until auto-stop equilibrium.',
    specsAr: 'عرض %MC وحرارة • منحنى تجفيف حي • إيقاف تلقائي',
    specsEn: '%MC + Temp Readout • Live Drying Curve • Auto-Stop',
    accentHex: '#EA580C',
    explodeOffset: [0, 0.06, 0.68],
  },
};

export const cameraPreset: Instrument3DCameraPreset = {
  viewDirection: [1.98, 1.12, 2.86],
  fovDeg: 36,
  targetHeightFill: 0.66,
  usableHeightMarginFactor: 0.94,
  targetWidthFill: 0.86,
};

/**
 * Standalone lazy-loaded procedural 3D model for `generic_moisture_analyzer_balance`.
 * Clamshell hinged lid tilted open clearly revealing the glowing amber/red halogen ring lamp (NO Bloom).
 */
export function build(): Instrument3DAssembly {
  const root = new THREE.Group();
  root.name = 'generic_moisture_analyzer_balance_procedural';
  const handles: Instrument3DPartHandle[] = [];
  const mats = createBalanceMaterials();

  const footH = 0.05;
  const bodyH = 0.26;
  const W = 1.18;
  const D = 1.40;
  const deckY = footH + bodyH;

  // 1. BASE CHASSIS & INTERNAL WEIGH CELL (FIXED)
  const baseGroup = new THREE.Group();
  addLevelingFeet(
    baseGroup,
    [
      [-0.46, -0.54],
      [0.46, -0.54],
      [-0.46, 0.54],
      [0.46, 0.54],
    ],
    footH,
    0.058,
    mats.rubber,
    mats.steel
  );
  const plinth = new THREE.Mesh(new THREE.BoxGeometry(W, bodyH, D - 0.14), mats.body);
  plinth.position.set(0, footH + bodyH / 2, -0.06);
  const chamberWell = new THREE.Mesh(
    new THREE.CylinderGeometry(0.42, 0.44, 0.055, 24),
    mats.navy
  );
  chamberWell.position.set(0, deckY + 0.025, -0.06);
  const rearHingeBlock = new THREE.Mesh(new THREE.BoxGeometry(0.84, 0.22, 0.24), mats.navy);
  rearHingeBlock.position.set(0, deckY + 0.11, -0.56);
  const cellInner = createWeighCellGroup(mats, 0.85, false);
  cellInner.position.set(0, footH + 0.16, -0.06);
  baseGroup.add(plinth, chamberWell, rearHingeBlock, cellInner);
  addSpiritBubbleLevel(baseGroup, -0.44, deckY + 0.02, 0.40, mats.steel);
  registerInstrumentPart(root, baseGroup, partsMeta.moist_base_cell, handles);

  // 2. CLAMSHELL HINGED HEATING LID — tilted open upward clearly (+Y)
  const lidGroup = new THREE.Group();
  const lidPivot = new THREE.Group();
  lidPivot.position.set(0, deckY + 0.20, -0.52);
  lidPivot.rotation.x = -0.62; // Hinged open so halogen ring is instantly visible!

  const hoodMain = new THREE.Mesh(new THREE.BoxGeometry(1.04, 0.20, 0.94), mats.body);
  hoodMain.position.set(0, 0.10, 0.46);
  const hoodCap = new THREE.Mesh(new THREE.BoxGeometry(0.92, 0.08, 0.80), mats.navy);
  hoodCap.position.set(0, 0.23, 0.44);
  const hoodHandle = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.036, 0.068), mats.amber);
  hoodHandle.position.set(0, 0.10, 0.96);
  lidPivot.add(hoodMain, hoodCap, hoodHandle);
  lidGroup.add(lidPivot);
  registerInstrumentPart(root, lidGroup, partsMeta.moist_heating_lid, handles);

  // 3. HALOGEN RING LAMP & HEAT REFLECTOR (+Y, +Z) — simple emissive amber/red (NO Bloom)
  const lampGroup = new THREE.Group();
  const lampPivot = new THREE.Group();
  lampPivot.position.set(0, deckY + 0.20, -0.52);
  lampPivot.rotation.x = -0.62;
  const reflector = new THREE.Mesh(
    new THREE.CylinderGeometry(0.34, 0.30, 0.045, 24),
    mats.steel
  );
  reflector.position.set(0, 0.02, 0.46);
  const halogenRing = new THREE.Mesh(
    new THREE.TorusGeometry(0.24, 0.026, 10, 32),
    new THREE.MeshStandardMaterial({
      color: 0xfb923c,
      emissive: 0xea580c,
      emissiveIntensity: 0.95,
      roughness: 0.18,
    })
  );
  halogenRing.rotation.x = Math.PI / 2;
  halogenRing.position.set(0, -0.005, 0.46);
  const innerRing = new THREE.Mesh(
    new THREE.TorusGeometry(0.13, 0.018, 10, 24),
    new THREE.MeshStandardMaterial({
      color: 0xf87171,
      emissive: 0xdc2626,
      emissiveIntensity: 0.9,
      roughness: 0.2,
    })
  );
  innerRing.rotation.x = Math.PI / 2;
  innerRing.position.set(0, -0.005, 0.46);
  lampPivot.add(reflector, halogenRing, innerRing);
  lampGroup.add(lampPivot);
  registerInstrumentPart(root, lampGroup, partsMeta.moist_halogen_lamp, handles);

  // 4. ALUMINUM SAMPLE PAN & LIFT HANDLER (+Y, +Z)
  const panGroup = new THREE.Group();
  const dish = new THREE.Mesh(
    new THREE.CylinderGeometry(0.30, 0.27, 0.036, 24),
    mats.steel
  );
  dish.position.set(0, deckY + 0.072, -0.06);
  const handlerFork = new THREE.Mesh(
    new THREE.BoxGeometry(0.08, 0.02, 0.34),
    mats.teal
  );
  handlerFork.position.set(0, deckY + 0.065, 0.28);
  panGroup.add(dish, handlerFork);
  registerInstrumentPart(root, panGroup, partsMeta.moist_sample_pan, handles);

  // 5. LCD DRYING MONITOR (+Z)
  const lcdGroup = new THREE.Group();
  const lcdPivot = new THREE.Group();
  lcdPivot.position.set(0, footH + 0.14, D / 2 - 0.02);
  lcdPivot.rotation.x = -0.36;
  const lcdBody = new THREE.Mesh(new THREE.BoxGeometry(W - 0.08, 0.24, 0.22), mats.navy);
  const screen = new THREE.Mesh(
    new THREE.PlaneGeometry(0.84, 0.175),
    new THREE.MeshBasicMaterial({
      map: createBalanceScreenTexture({
        title: 'HALOGEN MOISTURE • 105 °C',
        reading: '4.82 %MC',
        subtitle: 'DRYING CURVE • AUTO-STOP',
        accentHex: '#f59e0b',
        drawDryingCurve: true,
      }),
    })
  );
  screen.position.set(0, 0.01, 0.113);
  lcdPivot.add(lcdBody, screen);
  lcdGroup.add(lcdPivot);
  registerInstrumentPart(root, lcdGroup, partsMeta.moist_lcd_monitor, handles);

  root.updateMatrixWorld(true);
  const boundingBox = new THREE.Box3().setFromObject(root);
  const triangleCount = countObjectTriangles(root);

  return { root, parts: handles, source: 'procedural', triangleCount, boundingBox };
}
