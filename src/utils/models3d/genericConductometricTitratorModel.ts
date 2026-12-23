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
  cond_base_stirrer: {
    id: 'cond_base_stirrer',
    nameAr: 'الهيكل الرئيسي وحامل المحرّك المغناطيسي',
    nameEn: 'Chassis & Stirrer Base',
    roleAr:
      'يوفر قاعدة مستقرة مع محرّك مغناطيسي مدمج وشريط تمييز أزرق/فيروزي خاص بأنظمة قياس الناقلية الكهربائية.',
    roleEn:
      'Anchors the automated conductometric workstation with an integrated stirrer pad and signature blue-cyan conductivity trim.',
    specsAr: 'قاعدة معزولة • محرك مغناطيسي • تمييز أزرق/فيروزي',
    specsEn: 'Isolated Base • Magnetic Stirrer • Conductivity Trim',
    accentHex: '#0284C7',
    explodeOffset: [0, 0, 0],
  },
  cond_dosing_burette: {
    id: 'cond_dosing_burette',
    nameAr: 'وحدة التوزيع الآلية وزجاجة المحلول المعاير',
    nameEn: 'Dosing Burette Unit & Reagent Bottle',
    roleAr:
      'تضيف المحلول القياسي بتدفق متدرج ثابت لإبراز نقطتَي الانحناء والحد الأدنى على منحنى الناقلية الكهربائية.',
    roleEn:
      'Adds standardized titrant in precise increments to resolve crisp V-shaped inflection points along the conductivity curve.',
    specsAr: 'أسطوانة 20 mL • زجاجة كاشف كهرمانية • ضخ ثابت',
    specsEn: '20 mL Burette • Amber Bottle • Steady Dosing',
    accentHex: '#F59E0B',
    explodeOffset: [-0.62, 0.42, 0.04],
  },
  cond_cell_probe: {
    id: 'cond_cell_probe',
    nameAr: 'خلية قياس الناقلية وحساس الحرارة Pt1000',
    nameEn: 'Multi-Frequency Conductivity Cell & Temp Probe',
    roleAr:
      'خلية ناقلية رباعية/ثنائية الأقطاب بأطواق معدنية ظاهرة داخل عمود شفاف تقيس توصيل الأيونات مع تعويض حراري دقيق عبر Pt1000.',
    roleEn:
      'Transparent immersion conductivity cell housing visible metallic ring electrodes to track ionic conductance with real-time Pt1000 temperature compensation.',
    specsAr: 'أطواق أقطاب معدنية ظاهرة • تعويض Pt1000 • متعدد الترددات',
    specsEn: 'Exposed Ring Electrodes • Pt1000 Comp • Multi-Freq',
    accentHex: '#38BDF8',
    explodeOffset: [0, 0.56, 0.24],
  },
  cond_beaker_stirbar: {
    id: 'cond_beaker_stirbar',
    nameAr: 'كأس التفاعل الزجاجي وقضيب التحريك',
    nameEn: 'Titration Beaker & Stir Bar',
    roleAr:
      'يحتضن المحلول الأيوني قيد التحليل مع قضيب تحريك PTFE لتحقيق توزيع أيوني متساوٍ بين أطواق خلية الناقلية.',
    roleEn:
      'Holds the ionic sample solution with a PTFE magnetic stir bar ensuring uniform ion distribution across the conductivity electrodes.',
    specsAr: 'زجاج نقي • تحريك مستمر • سعة 100–250 mL',
    specsEn: 'Clear Glass Beaker • PTFE Stir Bar • 100–250 mL',
    accentHex: '#0EA5E9',
    explodeOffset: [0, 0.06, 0.62],
  },
  cond_analyzer_display: {
    id: 'cond_analyzer_display',
    nameAr: 'وحدة التحليل متعددة الترددات وشاشة µS/cm',
    nameEn: 'Multi-Frequency Analyzer & Display',
    roleAr:
      'تولّد إشارة قياس متعددة الترددات لمنع الاستقطاب القطبي، وتعرض قيمة الناقلية (µS/cm) والمنحنى المميز على شكل حرف V.',
    roleEn:
      'Drives multi-frequency AC excitation to eliminate electrode polarization while plotting live µS/cm V-shaped equivalence graphs.',
    specsAr: 'إثارة AC متعددة الترددات • عرض µS/cm • منحنى V حي',
    specsEn: 'Multi-Freq AC Driver • µS/cm Readout • Live V-Curve',
    accentHex: '#0284C7',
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
  root.name = 'generic_conductometric_titrator_procedural';
  const handles: Instrument3DPartHandle[] = [];
  const mats = createTitratorMaterials();

  // 1. BASE & STIRRER STAND with royal-blue conductivity accent (FIXED)
  registerInstrumentPart(root, createTitratorBaseGroup(mats, mats.blue), partsMeta.cond_base_stirrer, handles);

  // 2. DOSING BURETTE & AMBER BOTTLE (-X, +Y)
  registerInstrumentPart(root, createDosingBuretteGroup(mats, mats.blue), partsMeta.cond_dosing_burette, handles);

  // 3. CONDUCTIVITY CELL WITH VISIBLE METALLIC RINGS (+Y, +Z)
  const cellGroup = new THREE.Group();
  const armBar = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.06, 0.44), mats.navy);
  armBar.position.set(-0.04, 0.84, -0.02);
  // Transparent outer conductivity probe shaft revealing 3 metallic electrode rings!
  const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.036, 0.46, 14), mats.glass);
  shaft.position.set(-0.04, 0.64, 0.14);
  for (let i = 0; i < 3; i++) {
    const ring = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.032, 16), mats.steel);
    ring.position.set(-0.04, 0.46 + i * 0.068, 0.14);
    cellGroup.add(ring);
  }
  const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.09, 14), mats.blue);
  cap.position.set(-0.04, 0.90, 0.14);
  const pt1000 = new THREE.Mesh(new THREE.CylinderGeometry(0.011, 0.011, 0.42, 8), mats.steel);
  pt1000.position.set(0.06, 0.68, 0.12);
  cellGroup.add(armBar, shaft, cap, pt1000);
  registerInstrumentPart(root, cellGroup, partsMeta.cond_cell_probe, handles);

  // 4. BEAKER & STIR BAR (+Z)
  registerInstrumentPart(root, createTitrationBeakerGroup(mats, 0x93c5fd), partsMeta.cond_beaker_stirbar, handles);

  // 5. MULTI-FREQUENCY ANALYZER MODULE & µS/cm DISPLAY (+X, +Z)
  const dispGroup = new THREE.Group();
  const box = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.38, 0.24), mats.navy);
  box.position.set(0.58, 0.46, 0.16);
  const freqStripe = new THREE.Mesh(new THREE.BoxGeometry(0.70, 0.032, 0.26), mats.blue);
  freqStripe.position.set(0.58, 0.62, 0.16);
  const screen = new THREE.Mesh(
    new THREE.PlaneGeometry(0.60, 0.22),
    new THREE.MeshBasicMaterial({
      map: createTitratorScreenTexture({
        title: 'CONDUCTOMETRIC • MULTI-FREQ',
        reading: '412 µS/cm',
        subtitle: 'K = 1.00 cm⁻¹ • V-CURVE EP',
        accentHex: '#38bdf8',
        curveType: 'conductometric',
      }),
    })
  );
  screen.position.set(0.58, 0.46, 0.285);
  dispGroup.add(box, freqStripe, screen);
  registerInstrumentPart(root, dispGroup, partsMeta.cond_analyzer_display, handles);

  root.updateMatrixWorld(true);
  const boundingBox = new THREE.Box3().setFromObject(root);
  const triangleCount = countObjectTriangles(root);

  return { root, parts: handles, source: 'procedural', triangleCount, boundingBox };
}
