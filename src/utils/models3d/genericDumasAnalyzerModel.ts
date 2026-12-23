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
  dumas_cabinet_gas: {
    id: 'dumas_cabinet_gas',
    nameAr: 'الهيكل الرئيسي ونظام التحكم بالغاز الحامل',
    nameEn: 'Main Cabinet & Carrier Gas Manifold',
    roleAr:
      'خزانة مكتبية عالية تضم وحدات تنظيم غازات الهيليوم/الأرغون والأكسجين، وتحتضن أفران الاحتراق والاختزال معزولة حرارياً عن الإلكترونيات.',
    roleEn:
      'Tall benchtop cabinet integrating He/Ar carrier and O₂ combustion gas manifolds while thermally isolating dual furnace chambers.',
    specsAr: 'خزانة عمودية معزولة • تنظيم O₂/He • قاعدة ثابتة',
    specsEn: 'Insulated Vertical Cabinet • O₂/He Manifold • Rigid Frame',
    accentHex: '#64748B',
    explodeOffset: [0, 0, 0],
  },
  dumas_autosampler: {
    id: 'dumas_autosampler',
    nameAr: 'القرص الدوار لتلقيم العينات وصمام الإسقاط',
    nameEn: 'Autosampler Carousel & Sample Drop Valve',
    roleAr:
      'يحمل كبسولات القصدير المحتوية على العينات الصلبة أو السائلة ويسقطها آلياً عبر صمام مغلق إلى داخل فرن الاحتراق دون تسرب هواء.',
    roleEn:
      'Rotates tin-foil encapsulated samples above a gas-tight drop valve feeding directly into the combustion reactor without atmospheric ingress.',
    specsAr: 'قرص دوار متعدد المواقع • كبسولات قصدير • صمام إسقاط محكم',
    specsEn: 'Multi-Slot Carousel • Tin Capsules • Gas-Tight Drop Valve',
    accentHex: '#0284C7',
    explodeOffset: [0, 0.56, 0],
  },
  dumas_service_door: {
    id: 'dumas_service_door',
    nameAr: 'باب الخدمة الأمامي',
    nameEn: 'Front Service Door',
    roleAr:
      'يغطي منطقة أفران الاحتراق والاختزال العالية الحرارة ويوفر وصولاً سهلاً وسريعاً لاستبدال أنابيب الكوارتز ومصيدة الرماد.',
    roleEn:
      'Insulated front hinged panel shielding operators from high furnace temperatures while permitting fast reactor and ash-trap swaps.',
    specsAr: 'باب أمامي عازل • فتح سريع للصيانة • مزلاج أمان',
    specsEn: 'Insulated Service Door • Fast Tube Access • Safety Latch',
    accentHex: '#1E293B',
    explodeOffset: [0, 0.04, 0.78],
  },
  dumas_combustion_furnace: {
    id: 'dumas_combustion_furnace',
    nameAr: 'عمود فرن الاحتراق الكوارتزي ومصيدة الرماد',
    nameEn: 'Quartz Combustion Furnace & Ash Crucible Trap',
    roleAr:
      'يحرق العينة عند ~950–1050 °C بحقن الأكسجين النقي لتحويل جميع مركبات النيتروجين إلى أكاسيد النيتروجين (NOx) وحجز الرماد غير العضوي.',
    roleEn:
      'Flash-combusts tin capsules at ~950–1050 °C in pure oxygen, converting sample nitrogen to NOx gases while capturing inorganic residue in the ash crucible.',
    specsAr: 'حرارة 950–1050 °C • عمود كوارتز • مصيدة رماد قابلة للإخراج',
    specsEn: '950–1050 °C Furnace • Quartz Tube • Removable Ash Trap',
    accentHex: '#F59E0B',
    explodeOffset: [-0.56, 0.08, 0.52],
  },
  dumas_reduction_traps: {
    id: 'dumas_reduction_traps',
    nameAr: 'أنبوب الاختزال النحاسي وأعمدة إزالة الرطوبة/CO₂',
    nameEn: 'Reduction Furnace Tube & Moisture/CO₂ Trap Columns',
    roleAr:
      'يختزل النحاس الساخن أكاسيد النيتروجين (NOx) إلى غاز النيتروجين النقي (N₂)، ثم تزيل أعمدة الامتصاص الرطوبة وCO₂ قبل الكشف.',
    roleEn:
      'Heated copper granules reduce NOx quantitatively to N₂ while downstream absorber columns scrub H₂O and CO₂ cleanly.',
    specsAr: 'نحاس اختزال ~650 °C • مصيدة ماء • إزالة CO₂',
    specsEn: 'Copper Reduction ~650 °C • H₂O Scrubber • CO₂ Trap',
    accentHex: '#0D9488',
    explodeOffset: [0.56, 0.08, 0.52],
  },
  dumas_tcd_display: {
    id: 'dumas_tcd_display',
    nameAr: 'كاشف الموصلية الحرارية (TCD) وشاشة %N/%Protein',
    nameEn: 'TCD Detector & %N/%Protein Display',
    roleAr:
      'يقيس غاز النيتروجين النقي الناتج عبر كاشف الموصلية الحرارية (TCD) ويحوّل الإشارة مباشرةً إلى نسبة %N أو نسبة البروتين الخام.',
    roleEn:
      'Quantifies purified N₂ effluent via a stable Thermal Conductivity Detector (TCD), displaying instant %N and calculated crude protein.',
    specsAr: 'كاشف TCD دقيق • عرض %N / %Protein • نتائج خلال دقائق',
    specsEn: 'Precision TCD • %N / %Protein UI • Rapid Combustion Run',
    accentHex: '#14B8A6',
    explodeOffset: [0.58, 0.44, 0.08],
  },
};

export const cameraPreset: Instrument3DCameraPreset = {
  viewDirection: [1.98, 0.92, 2.98],
  fovDeg: 36,
  targetHeightFill: 0.68,
  usableHeightMarginFactor: 0.94,
  targetWidthFill: 0.86,
};

/**
 * Standalone lazy-loaded procedural 3D model for `generic_dumas_analyzer`.
 * Tall cabinet topped by tin-capsule autosampler carousel, front service door hiding
 * dual quartz combustion (subtle amber-orange emissive, NO Bloom) & copper reduction furnaces.
 */
export function build(): Instrument3DAssembly {
  const root = new THREE.Group();
  root.name = 'generic_dumas_analyzer_procedural';
  const handles: Instrument3DPartHandle[] = [];
  const mats = createTitratorMaterials();

  const footH = 0.05;
  const H = 1.24;
  const W = 1.44;
  const D = 0.98;
  const topY = footH + H;

  // 1. MAIN CABINET & GAS MANIFOLD (FIXED)
  const cabGroup = new THREE.Group();
  const footGeo = new THREE.CylinderGeometry(0.068, 0.076, footH, 12);
  [
    [-0.58, -0.36],
    [0.58, -0.36],
    [-0.58, 0.36],
    [0.58, 0.36],
  ].forEach(([fx, fz]) => {
    const f = new THREE.Mesh(footGeo, mats.rubber);
    f.position.set(fx, footH / 2, fz);
    cabGroup.add(f);
  });
  const plinth = new THREE.Mesh(new THREE.BoxGeometry(W, 0.14, D), mats.slate);
  plinth.position.set(0, footH + 0.07, 0);
  const rear = new THREE.Mesh(new THREE.BoxGeometry(W, H - 0.14, 0.36), mats.body);
  rear.position.set(0, footH + 0.14 + (H - 0.14) / 2, -D / 2 + 0.18);
  const topSlab = new THREE.Mesh(new THREE.BoxGeometry(W, 0.10, D), mats.body);
  topSlab.position.set(0, topY - 0.05, 0);
  const leftWall = new THREE.Mesh(new THREE.BoxGeometry(0.16, H - 0.24, D - 0.36), mats.body);
  leftWall.position.set(-W / 2 + 0.08, footH + 0.14 + (H - 0.24) / 2, 0.18);
  const rightWall = new THREE.Mesh(new THREE.BoxGeometry(0.28, H - 0.24, D - 0.36), mats.navy);
  rightWall.position.set(W / 2 - 0.14, footH + 0.14 + (H - 0.24) / 2, 0.18);
  const bayBack = new THREE.Mesh(
    new THREE.BoxGeometry(0.84, H - 0.26, 0.06),
    new THREE.MeshStandardMaterial({ color: 0x0b1220, roughness: 0.85 })
  );
  bayBack.position.set(-0.14, footH + 0.14 + (H - 0.26) / 2, -0.10);
  const trimL = new THREE.Mesh(new THREE.BoxGeometry(0.022, H - 0.10, D - 0.10), mats.teal);
  trimL.position.set(-W / 2 - 0.008, footH + H / 2, 0);
  cabGroup.add(plinth, rear, topSlab, leftWall, rightWall, bayBack, trimL);
  registerInstrumentPart(root, cabGroup, partsMeta.dumas_cabinet_gas, handles);

  // 2. AUTOSAMPLER CAROUSEL & DROP VALVE (+Y)
  const carGroup = new THREE.Group();
  const baseCollar = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.14, 0.10, 18), mats.navy);
  baseCollar.position.set(-0.34, topY + 0.05, 0.02);
  const carousel = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.32, 0.055, 24), mats.slate);
  carousel.position.set(-0.18, topY + 0.13, 0.02);
  carGroup.add(baseCollar, carousel);
  for (let i = 0; i < 10; i++) {
    const a = (i / 10) * Math.PI * 2;
    const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.024, 0.048, 10), mats.steel);
    cap.position.set(-0.18 + Math.cos(a) * 0.23, topY + 0.18, 0.02 + Math.sin(a) * 0.23);
    carGroup.add(cap);
  }
  registerInstrumentPart(root, carGroup, partsMeta.dumas_autosampler, handles);

  // 3. FRONT SERVICE DOOR (+Z)
  const doorGroup = new THREE.Group();
  const doorPanel = new THREE.Mesh(new THREE.BoxGeometry(0.96, H - 0.26, 0.052), mats.body);
  doorPanel.position.set(-0.14, footH + 0.14 + (H - 0.26) / 2, D / 2 + 0.025);
  const doorWindow = new THREE.Mesh(
    new THREE.BoxGeometry(0.62, 0.56, 0.022),
    new THREE.MeshStandardMaterial({ color: 0x0f172a, transparent: true, opacity: 0.42, roughness: 0.1, depthWrite: false })
  );
  doorWindow.position.set(-0.14, footH + 0.68, D / 2 + 0.056);
  const latch = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.24, 0.048), mats.teal);
  latch.position.set(0.28, footH + 0.66, D / 2 + 0.058);
  doorGroup.add(doorPanel, doorWindow, latch);
  registerInstrumentPart(root, doorGroup, partsMeta.dumas_service_door, handles);

  // 4. QUARTZ COMBUSTION FURNACE & ASH CRUCIBLE (-X, +Z) — subtle amber emissive (NO Bloom)
  const combGroup = new THREE.Group();
  const fx = -0.34;
  const fz = 0.06;
  const furnaceGlow = new THREE.Mesh(
    new THREE.CylinderGeometry(0.11, 0.11, 0.56, 18),
    new THREE.MeshStandardMaterial({
      color: 0xfb923c,
      emissive: 0xea580c,
      emissiveIntensity: 0.78,
      transparent: true,
      opacity: 0.68,
      roughness: 0.22,
    })
  );
  furnaceGlow.position.set(fx, footH + 0.72, fz);
  const quartzCol = new THREE.Mesh(new THREE.CylinderGeometry(0.072, 0.072, 0.78, 16), mats.glass);
  quartzCol.position.set(fx, footH + 0.68, fz);
  const ashTrap = new THREE.Mesh(new THREE.CylinderGeometry(0.088, 0.088, 0.18, 16), mats.steel);
  ashTrap.position.set(fx, footH + 0.28, fz);
  combGroup.add(furnaceGlow, quartzCol, ashTrap);
  registerInstrumentPart(root, combGroup, partsMeta.dumas_combustion_furnace, handles);

  // 5. COPPER REDUCTION FURNACE & H2O/CO2 TRAPS (+X, +Z)
  const redGroup = new THREE.Group();
  const rx = 0.06;
  const copperTube = new THREE.Mesh(
    new THREE.CylinderGeometry(0.072, 0.072, 0.68, 16),
    new THREE.MeshStandardMaterial({ color: 0xb45309, roughness: 0.32, metalness: 0.78 })
  );
  copperTube.position.set(rx, footH + 0.64, fz);
  const moistureCol = new THREE.Mesh(new THREE.CylinderGeometry(0.048, 0.048, 0.34, 14), mats.glass);
  moistureCol.position.set(rx + 0.14, footH + 0.42, fz + 0.10);
  const beads = new THREE.Mesh(
    new THREE.CylinderGeometry(0.036, 0.036, 0.24, 12),
    new THREE.MeshStandardMaterial({ color: 0x0284c7, roughness: 0.78 })
  );
  beads.position.set(rx + 0.14, footH + 0.41, fz + 0.10);
  redGroup.add(copperTube, moistureCol, beads);
  registerInstrumentPart(root, redGroup, partsMeta.dumas_reduction_traps, handles);

  // 6. TCD DETECTOR & %N / %PROTEIN DISPLAY (+X, +Y)
  const tcdGroup = new THREE.Group();
  const tcdBlock = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.24, 0.26), mats.teal);
  tcdBlock.position.set(W / 2 - 0.14, footH + 0.56, 0.18);
  const screen = new THREE.Mesh(
    new THREE.PlaneGeometry(0.24, 0.10),
    new THREE.MeshBasicMaterial({
      map: createTitratorScreenTexture({
        title: 'DUMAS TCD',
        reading: '16.4 %P',
        subtitle: '2.62 %N • O₂ OK',
        accentHex: '#14b8a6',
        curveType: 'burette',
      }),
    })
  );
  screen.position.set(W / 2 - 0.14, footH + 0.88, D / 2 + 0.01);
  tcdGroup.add(tcdBlock, screen);
  registerInstrumentPart(root, tcdGroup, partsMeta.dumas_tcd_display, handles);

  root.updateMatrixWorld(true);
  const boundingBox = new THREE.Box3().setFromObject(root);
  const triangleCount = countObjectTriangles(root);

  return { root, parts: handles, source: 'procedural', triangleCount, boundingBox };
}
