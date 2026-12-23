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
  kj_dual_base: {
    id: 'kj_dual_base',
    nameAr: 'قاعدة الوحدتين وهيكل وحدة التقطير',
    nameEn: 'Dual System Base & Distillation Tower Body',
    roleAr:
      'يجمع منظومة كلدال كاملة على قاعدة متينة: وحدة الهضم الحمضي الحرارية (يساراً) وبرج التقطير بالبخار الأوتوماتيكي (يميناً).',
    roleEn:
      'Integrates the complete Kjeldahl workflow on a shared platform pairing the acid digestion block (left) with the automated steam distillation unit (right).',
    specsAr: 'وحدتان متجاورتان • عزل أبخرة وأحماض • برج تقطير فولاذي',
    specsEn: 'Paired Acid/Steam Units • Corrosion Resistant • Shared Base',
    accentHex: '#64748B',
    explodeOffset: [0, 0, 0],
  },
  kj_digestion_block: {
    id: 'kj_digestion_block',
    nameAr: 'كتلة التسخين وأنابيب الهضم الزجاجية الستة',
    nameEn: 'Digestion Heating Block & 6 Kjeldahl Tubes',
    roleAr:
      'تسخّن كتلة الألمنيوم/الغرافيت أنابيب الهضم الزجاجية الستة عند ~420 °C لتحويل النيتروجين العضوي إلى كبريتات الأمونيوم بمساعدة حمض الكبريتيك.',
    roleEn:
      'High-temp heating block digesting 6 borosilicate Kjeldahl tubes (~420 °C) in H₂SO₄ to convert organic nitrogen quantitatively into ammonium sulfate.',
    specsAr: '6 أنابيب هضم زجاجية • تسخين حتى 420 °C • توزيع حراري متجانس',
    specsEn: '6 Kjeldahl Glass Tubes • Up to 420 °C • Uniform Block',
    accentHex: '#84CC16',
    explodeOffset: [-0.52, 0.08, 0.56],
  },
  kj_fume_scrubber: {
    id: 'kj_fume_scrubber',
    nameAr: 'غطاء سحب الأبخرة ووحدة غسل الغازات (Scrubber)',
    nameEn: 'Fume Suction Manifold & Gas Scrubber',
    roleAr:
      'يجمع أبخرة حمض الكبريتيك السامة (SO₂/SO₃) من رؤوس الأنابيب الستة ويمررها عبر وحدة غسل وتحييد لحماية المخبر والبيئة.',
    roleEn:
      'Exhaust manifold sealing all 6 digestion tubes and routing hazardous acid fumes through a neutralizing gas scrubber.',
    specsAr: 'سحب أبخرة مغلق • تحييد SO₂/SO₃ • حماية المخبر',
    specsEn: 'Sealed Exhaust Manifold • Acid Neutralizer • Lab Safety',
    accentHex: '#0284C7',
    explodeOffset: [-0.50, 0.58, 0.02],
  },
  kj_safety_door: {
    id: 'kj_safety_door',
    nameAr: 'باب الأمان الشفاف الأمامي لوحدة التقطير',
    nameEn: 'Transparent Safety Splash Door',
    roleAr:
      'يحمي المشغّل من تطاير المحاليل القلوية الساخنة (NaOH) والبخار أثناء التقطير، مع قفل أمان يوقف البخار فوراً عند الفتح.',
    roleEn:
      'Clear interlocked safety splash shield protecting operators from hot steam and caustic NaOH splashes during distillation.',
    specsAr: 'درع أمان شفاف • قفل Interlock تلقائي • وصول سهل للأنبوب',
    specsEn: 'Clear Splash Shield • Auto Interlock • Easy Tube Load',
    accentHex: '#0D9488',
    explodeOffset: [0.44, 0.06, 0.68],
  },
  kj_steam_condenser: {
    id: 'kj_steam_condenser',
    nameAr: 'مولّد البخار والمكثف الزجاجي وقارورة الاستقبال',
    nameEn: 'Steam Generator, Glass Condenser & Receiving Flask',
    roleAr:
      'يحرّر بخار الماء غاز الأمونيا (NH₃) بعد القلوية، ثم يبرّده المكثف الزجاجي العمودي ويجمعه في قارورة إرلنماير تحتوي حمض البوريك.',
    roleEn:
      'Injects live steam to strip NH₃ vapor, which cools inside the vertical glass condenser and collects into the boric-acid receiving flask.',
    specsAr: 'مولد بخار آلي • مكثف زجاجي عمودي • قارورة إرلنماير',
    specsEn: 'Automated Steam Gen • Glass Condenser • Receiving Flask',
    accentHex: '#14B8A6',
    explodeOffset: [0.46, 0.56, 0.06],
  },
  kj_reagents_screen: {
    id: 'kj_reagents_screen',
    nameAr: 'خزانات الكواشف الجانبية وشاشة التحكم',
    nameEn: 'Reagent Canisters & Touchscreen Panel',
    roleAr:
      'تخزن محاليل NaOH والماء المقطر وحمض البوريك للضخ التلقائي، بينما تدير شاشة اللمس دورة التقطير وزمن البخار والحسابات.',
    roleEn:
      'Stores NaOH, DI water, and boric acid canisters for automatic dosing alongside the interactive distillation touchscreen controller.',
    specsAr: 'خزانات NaOH / H₂O / H₃BO₃ • شاشة لمس • ضخ كواشف آلي',
    specsEn: 'NaOH / H₂O / H₃BO₃ Tanks • Touchscreen • Auto Dosing',
    accentHex: '#F59E0B',
    explodeOffset: [0.64, 0.08, 0.08],
  },
};

export const cameraPreset: Instrument3DCameraPreset = {
  viewDirection: [1.65, 1.02, 3.65],
  fovDeg: 36,
  targetHeightFill: 0.64,
  usableHeightMarginFactor: 0.94,
  targetWidthFill: 0.88,
};

/**
 * Standalone lazy-loaded procedural 3D model for `generic_kjeldahl_system`.
 * Horizontally paired acid digestion block (6 glass tubes + fume scrubber) & automated steam distillation tower.
 */
export function build(): Instrument3DAssembly {
  const root = new THREE.Group();
  root.name = 'generic_kjeldahl_system_procedural';
  const handles: Instrument3DPartHandle[] = [];
  const mats = createTitratorMaterials();

  const footH = 0.05;
  const digX = -0.68;
  const distX = 0.36;
  const H = 1.18;

  // 1. DUAL SYSTEM BASE & DISTILLATION TOWER BODY (FIXED)
  const baseGroup = new THREE.Group();
  const footGeo = new THREE.CylinderGeometry(0.064, 0.072, footH, 12);
  [
    [-1.08, -0.36],
    [-0.28, -0.36],
    [-1.08, 0.36],
    [-0.28, 0.36],
    [-0.08, -0.36],
    [0.86, -0.36],
    [-0.08, 0.36],
    [0.86, 0.36],
  ].forEach(([fx, fz]) => {
    const f = new THREE.Mesh(footGeo, mats.rubber);
    f.position.set(fx, footH / 2, fz);
    baseGroup.add(f);
  });
  // Left digester lower frame
  const digBase = new THREE.Mesh(new THREE.BoxGeometry(0.92, 0.24, 0.86), mats.navy);
  digBase.position.set(digX, footH + 0.12, 0);
  // Right distillation tower spine
  const distBase = new THREE.Mesh(new THREE.BoxGeometry(0.94, 0.16, 0.90), mats.slate);
  distBase.position.set(distX, footH + 0.08, 0);
  const distBack = new THREE.Mesh(new THREE.BoxGeometry(0.94, H - 0.16, 0.30), mats.body);
  distBack.position.set(distX, footH + 0.16 + (H - 0.16) / 2, -0.30);
  const distTop = new THREE.Mesh(new THREE.BoxGeometry(0.94, 0.14, 0.90), mats.navy);
  distTop.position.set(distX, footH + H - 0.07, 0);
  const sideTrim = new THREE.Mesh(new THREE.BoxGeometry(0.024, H - 0.12, 0.82), mats.teal);
  sideTrim.position.set(distX - 0.48, footH + H / 2, 0);
  baseGroup.add(digBase, distBase, distBack, distTop, sideTrim);
  registerInstrumentPart(root, baseGroup, partsMeta.kj_dual_base, handles);

  // 2. DIGESTION HEATING BLOCK & 6 GLASS KJELDAHL TUBES (-X, +Z)
  const digGroup = new THREE.Group();
  const block = new THREE.Mesh(new THREE.BoxGeometry(0.84, 0.30, 0.56), mats.slate);
  block.position.set(digX, footH + 0.39, 0);
  digGroup.add(block);
  const acidMat = new THREE.MeshStandardMaterial({
    color: 0xa3e635,
    transparent: true,
    opacity: 0.56,
    roughness: 0.16,
    depthWrite: false,
  });
  for (let r = 0; r < 2; r++) {
    for (let c = 0; c < 3; c++) {
      const tx = digX - 0.24 + c * 0.24;
      const tz = -0.13 + r * 0.26;
      const tube = new THREE.Mesh(new THREE.CylinderGeometry(0.064, 0.064, 0.62, 16), mats.glass);
      tube.position.set(tx, footH + 0.64, tz);
      const liq = new THREE.Mesh(new THREE.CylinderGeometry(0.054, 0.054, 0.26, 14), acidMat);
      liq.position.set(tx, footH + 0.49, tz);
      digGroup.add(tube, liq);
    }
  }
  registerInstrumentPart(root, digGroup, partsMeta.kj_digestion_block, handles);

  // 3. FUME SUCTION MANIFOLD & GAS SCRUBBER (-X, +Y)
  const fumeGroup = new THREE.Group();
  const hood = new THREE.Mesh(new THREE.BoxGeometry(0.82, 0.11, 0.56), mats.glass);
  hood.position.set(digX, footH + 1.00, 0);
  const ductCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(digX, footH + 1.06, -0.06),
    new THREE.Vector3(digX - 0.08, footH + 1.24, -0.24),
    new THREE.Vector3(digX - 0.36, footH + 1.02, -0.34),
  ]);
  const duct = new THREE.Mesh(new THREE.TubeGeometry(ductCurve, 12, 0.042, 10, false), mats.slate);
  const scrubber = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 0.36, 16), mats.blue);
  scrubber.position.set(digX - 0.38, footH + 0.62, -0.36);
  fumeGroup.add(hood, duct, scrubber);
  registerInstrumentPart(root, fumeGroup, partsMeta.kj_fume_scrubber, handles);

  // 4. TRANSPARENT SAFETY SPLASH DOOR (+X, +Z)
  const doorGroup = new THREE.Group();
  const splash = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.78, 0.028), mats.glass);
  splash.position.set(distX, footH + 0.58, 0.44);
  const topRail = new THREE.Mesh(new THREE.BoxGeometry(0.80, 0.04, 0.044), mats.navy);
  topRail.position.set(distX, footH + 0.97, 0.44);
  const handle = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.036, 0.056), mats.teal);
  handle.position.set(distX, footH + 0.34, 0.47);
  doorGroup.add(splash, topRail, handle);
  registerInstrumentPart(root, doorGroup, partsMeta.kj_safety_door, handles);

  // 5. STEAM GENERATOR, GLASS CONDENSER & RECEIVING FLASK (+X, +Y)
  const stmGroup = new THREE.Group();
  const activeTube = new THREE.Mesh(new THREE.CylinderGeometry(0.068, 0.068, 0.54, 16), mats.glass);
  activeTube.position.set(distX - 0.18, footH + 0.52, 0.06);
  const condenser = new THREE.Mesh(new THREE.CylinderGeometry(0.056, 0.056, 0.48, 16), mats.glass);
  condenser.position.set(distX + 0.18, footH + 0.68, 0.06);
  const coil = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.028, 0.40, 12), mats.steel);
  coil.position.set(distX + 0.18, footH + 0.68, 0.06);
  // Conical Erlenmeyer receiving flask with pale green boric acid solution
  const flask = new THREE.Mesh(new THREE.CylinderGeometry(0.042, 0.125, 0.24, 18), mats.glass);
  flask.position.set(distX + 0.18, footH + 0.30, 0.08);
  const boricLiq = new THREE.Mesh(
    new THREE.CylinderGeometry(0.072, 0.115, 0.11, 16),
    new THREE.MeshStandardMaterial({ color: 0x34d399, transparent: true, opacity: 0.5, roughness: 0.14, depthWrite: false })
  );
  boricLiq.position.set(distX + 0.18, footH + 0.24, 0.08);
  const bridge = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.06, 0.06), mats.teal);
  bridge.position.set(distX, footH + 0.92, 0.06);
  stmGroup.add(activeTube, condenser, coil, flask, boricLiq, bridge);
  registerInstrumentPart(root, stmGroup, partsMeta.kj_steam_condenser, handles);

  // 6. SIDE REAGENT CANISTERS & TOUCHSCREEN PANEL (+X clear of condenser)
  const rgGroup = new THREE.Group();
  const canX = distX + 0.68;
  [0x0284c7, 0x0d9488, 0xf59e0b].forEach((col, i) => {
    const c = new THREE.Mesh(
      new THREE.CylinderGeometry(0.095, 0.095, 0.38, 14),
      new THREE.MeshStandardMaterial({ color: 0xf1f5f9, transparent: true, opacity: 0.72, roughness: 0.2 })
    );
    c.position.set(canX, footH + 0.22, -0.24 + i * 0.24);
    const cap = new THREE.Mesh(
      new THREE.CylinderGeometry(0.042, 0.042, 0.05, 10),
      new THREE.MeshStandardMaterial({ color: col, roughness: 0.3 })
    );
    cap.position.set(canX, footH + 0.43, -0.24 + i * 0.24);
    rgGroup.add(c, cap);
  });
  const screen = new THREE.Mesh(
    new THREE.PlaneGeometry(0.56, 0.19),
    new THREE.MeshBasicMaterial({
      map: createTitratorScreenTexture({
        title: 'KJELDAHL STEAM DISTIL',
        reading: '18.2 %P',
        subtitle: 'DIGEST 420 °C • STEAM 100%',
        accentHex: '#14b8a6',
        curveType: 'burette',
      }),
    })
  );
  screen.position.set(distX, footH + H - 0.07, 0.46);
  rgGroup.add(screen);
  registerInstrumentPart(root, rgGroup, partsMeta.kj_reagents_screen, handles);

  root.updateMatrixWorld(true);
  const boundingBox = new THREE.Box3().setFromObject(root);
  const triangleCount = countObjectTriangles(root);

  return { root, parts: handles, source: 'procedural', triangleCount, boundingBox };
}
