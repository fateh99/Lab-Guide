import * as THREE from 'three';
import type {
  Instrument3DAssembly,
  Instrument3DCameraPreset,
  Instrument3DPartHandle,
  Instrument3DPartMetadata,
} from '../../types/instrument3DModel';
import { countObjectTriangles, registerInstrumentPart } from '../instrument3DGlbLoader';

export const partsMeta: Record<string, Instrument3DPartMetadata> = {
  tds_base_decks: {
    id: 'tds_base_decks',
    nameAr: 'القاعدة المشتركة وقاعدتا المحرك والاهتزاز',
    nameEn: 'Base Decks & Electromagnetic/Cam Drives',
    roleAr:
      'محطة ثنائية منسّقة تجمع محرك الكامة لجهاز الكثافة المطروقة يساراً ومحرك الاهتزاز الكهرومغناطيسي لهزاز المناخل يميناً.',
    roleEn:
      'Unified dual-station base housing the motorized cam drive for tapped density (left) and electromagnetic vibratory base for sieve shaking (right).',
    specsAr: 'محطتان متجاورتان • محرك كامة + اهتزاز كهرومغناطيسي',
    specsEn: 'Dual Station • Lift-Cam Drive + EM Sieve Drive',
    accentHex: '#1E293B',
    explodeOffset: [0, 0, 0],
  },
  tds_graduated_cylinders: {
    id: 'tds_graduated_cylinders',
    nameAr: 'المخباران الزجاجيان وحلقات الإحكام والمسحوق',
    nameEn: 'Twin Graduated Cylinders, Foam Locks & Powder',
    roleAr:
      'مخباران زجاجيان مدرّجان بسعة 100/250 mL محكمان بحلقات إسفنجية وقفل دوران يحتويان عينتي مسحوق دوائي لقياس الحجم المطروق.',
    roleEn:
      'Pair of 100/250 mL graduated borosilicate cylinders locked with foam rings and filled with powder beds for tapped volume determination.',
    specsAr: 'سعة 100 / 250 mL • تدريج حجمي • USP <616>',
    specsEn: '100/250 mL Cylinders • Powder Bed • USP <616>',
    accentHex: '#38BDF8',
    explodeOffset: [-0.14, 0.04, 0.20],
  },
  tds_tapping_platform: {
    id: 'tds_tapping_platform',
    nameAr: 'منصة الطَرق العمودية وعمودا الكامة',
    nameEn: 'Tapping Anvil Platform & Lift Cam',
    roleAr:
      'منصة سندان معدنية متينة ترتفع وتسقط بانتظام عبر عمودي توجيه وكامة دوارة لتحقيق طَرق قياسي (300 ضرب/دقيقة).',
    roleEn:
      'Hardened anvil platform lifted and dropped cyclically along twin guide shafts by a calibrated cam for standardized tapping strokes.',
    specsAr: '300 ضربة/دقيقة • شوط 3 أو 14 mm • تدوير تلقائي للمخبار',
    specsEn: '300 taps/min • Precision Cam Drop • Twin Guide Shafts',
    accentHex: '#0D9488',
    explodeOffset: [-0.16, 0.16, 0],
  },
  tds_sieve_stack: {
    id: 'tds_sieve_stack',
    nameAr: 'برج المناخل التحليلية المتراصة وصينية الجمع',
    nameEn: '5 Stacked Stainless Test Sieves & Receiver Pan',
    roleAr:
      'برج مكوّن من خمسة مناخل قياسية من الفولاذ المقاوم للصدأ متدرجة الفتحات فوق صينية جمع سفلية لفصل التدرج الحبيبي وفق USP <786>.',
    roleEn:
      'Nested stack of five precision stainless analytical sieves descending in mesh aperture atop a solid bottom receiver pan.',
    specsAr: '5 مناخل قياسية • صينية جمع سفلية • USP <786>',
    specsEn: '5 Stainless Sieves • Receiver Pan • USP <786>',
    accentHex: '#64748B',
    explodeOffset: [0.14, 0.16, 0],
  },
  tds_clamping_lid: {
    id: 'tds_clamping_lid',
    nameAr: 'غطاء التثبيت الشفاف وقضبان الشد النجمية',
    nameEn: 'Acrylic Clamping Lid & Locking Rods',
    roleAr:
      'غطاء أكريليك علوي شفاف يضغط برج المناخل بإحكام عبر قضيبين فولاذيين رأسيين ومقبضين نجميين لمنع تسرب الغبار أثناء النخل.',
    roleEn:
      'Transparent acrylic clamping cover cinched down over the sieve stack by dual vertical tie rods and ergonomic star-wheel knobs.',
    specsAr: 'غطاء شفاف • قضبان شد من الفولاذ المقاوم للصدأ • مقابض نجمية',
    specsEn: 'Clear Acrylic Lid • Dual Tie Rods • Star Knobs',
    accentHex: '#06B6D4',
    explodeOffset: [0.14, 0.08, 0.20],
  },
  tds_control_panels: {
    id: 'tds_control_panels',
    nameAr: 'لوحتا التحكم الرقميتان لعدّ الضربات وسعة الاهتزاز',
    nameEn: 'Digital Tap Counter & Sieve Amplitude Panels',
    roleAr:
      'شاشتان أماميتان مائلتان تعرضان عدد الضربات ومعامل هاوسنر (3000 taps / Hausner) يساراً وسعة وزمن اهتزاز المناخل يميناً.',
    roleEn:
      'Dual front digital panels logging tap count & Hausner ratio (left) and vibratory sieve amplitude & timer (right).',
    specsAr: '3000 taps / Hausner • سعة اهتزاز mm • مؤقت رقمي',
    specsEn: '3000 taps / Hausner • Amplitude Control • Dual Panels',
    accentHex: '#0284C7',
    explodeOffset: [0, 0.02, 0.22],
  },
};

export const cameraPreset: Instrument3DCameraPreset = {
  viewDirection: [1.72, 0.92, 3.20],
  fovDeg: 36,
  targetHeightFill: 0.62,
  usableHeightMarginFactor: 0.94,
  targetWidthFill: 0.88,
};

function createTapPanelTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 384;
  canvas.height = 176;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#07131e';
    ctx.fillRect(0, 0, 384, 176);
    ctx.strokeStyle = '#0d9488';
    ctx.lineWidth = 4;
    ctx.strokeRect(6, 6, 372, 164);

    ctx.fillStyle = '#94a3b8';
    ctx.font = 'bold 16px ui-monospace, monospace';
    ctx.fillText('TAPPED DENSITY • USP <616>', 20, 34);
    ctx.fillStyle = '#38bdf8';
    ctx.font = 'bold 48px ui-monospace, monospace';
    ctx.fillText('3000', 20, 96);
    ctx.fillStyle = '#2dd4bf';
    ctx.font = 'bold 22px ui-monospace, monospace';
    ctx.fillText('taps', 166, 94);

    ctx.fillStyle = '#fbbf24';
    ctx.font = 'bold 22px ui-monospace, monospace';
    ctx.fillText('HAUSNER: 1.18  •  CI 15%', 20, 146);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

function createSievePanelTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 384;
  canvas.height = 176;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#07131e';
    ctx.fillRect(0, 0, 384, 176);
    ctx.strokeStyle = '#06b6d4';
    ctx.lineWidth = 4;
    ctx.strokeRect(6, 6, 372, 164);

    ctx.fillStyle = '#94a3b8';
    ctx.font = 'bold 16px ui-monospace, monospace';
    ctx.fillText('SIEVE SHAKER • USP <786>', 20, 34);
    ctx.fillStyle = '#38bdf8';
    ctx.font = 'bold 46px ui-monospace, monospace';
    ctx.fillText('1.50 mm', 20, 96);
    ctx.fillStyle = '#34d399';
    ctx.font = 'bold 22px ui-monospace, monospace';
    ctx.fillText('AMP • TIMER 10:00 MIN', 20, 146);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

export function build(): Instrument3DAssembly {
  const root = new THREE.Group();
  root.name = 'generic_tapped_density_sieve_procedural';
  const handles: Instrument3DPartHandle[] = [];

  const bodyWhite = new THREE.MeshStandardMaterial({ color: 0xe6edf4, roughness: 0.28, metalness: 0.22 });
  const navyMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.42, metalness: 0.34 });
  const slateMat = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.46, metalness: 0.40 });
  const steelMat = new THREE.MeshStandardMaterial({ color: 0xdbe3ec, roughness: 0.18, metalness: 0.90 });
  const steelDarkMat = new THREE.MeshStandardMaterial({ color: 0x94a3b8, roughness: 0.26, metalness: 0.84 });
  const tealMat = new THREE.MeshStandardMaterial({ color: 0x0d9488, roughness: 0.28, metalness: 0.22 });
  const cyanMat = new THREE.MeshStandardMaterial({ color: 0x06b6d4, roughness: 0.26, metalness: 0.22 });
  const powderMat = new THREE.MeshStandardMaterial({ color: 0xfef3c7, roughness: 0.82, metalness: 0.02 });
  const rubberMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.90 });
  const glassMat = new THREE.MeshStandardMaterial({
    color: 0xdbeafe,
    transparent: true,
    opacity: 0.38,
    roughness: 0.08,
    depthWrite: false,
    side: THREE.DoubleSide,
  });

  const footH = 0.036;
  const deckY = footH + 0.18; // 0.216
  const leftX = -0.29;
  const rightX = 0.28;

  // 1. BASE DECKS & EM/CAM DRIVES (FIXED)
  const baseGroup = new THREE.Group();
  [
    [-0.50, -0.20],
    [0.50, -0.20],
    [-0.50, 0.20],
    [0.50, 0.20],
  ].forEach(([fx, fz]) => {
    const f = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.044, footH, 14), rubberMat);
    f.position.set(fx, footH / 2, fz);
    baseGroup.add(f);
  });

  // Shared plinth mat
  const sharedPlinth = new THREE.Mesh(new THREE.BoxGeometry(1.12, 0.048, 0.48), navyMat);
  sharedPlinth.position.set(0, footH + 0.024, 0);

  // Left: Tapped Density motor chassis
  const tapBox = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.14, 0.38), bodyWhite);
  tapBox.position.set(leftX, footH + 0.11, 0);
  const tapTrim = new THREE.Mesh(new THREE.BoxGeometry(0.468, 0.018, 0.388), tealMat);
  tapTrim.position.set(leftX, footH + 0.17, 0);

  // Right: Circular Electromagnetic Sieve Shaker drive base
  const sieveDrum = new THREE.Mesh(new THREE.CylinderGeometry(0.215, 0.235, 0.15, 28), bodyWhite);
  sieveDrum.position.set(rightX, footH + 0.115, 0);
  const sieveRing = new THREE.Mesh(new THREE.TorusGeometry(0.222, 0.010, 8, 28), cyanMat);
  sieveRing.rotation.x = Math.PI / 2;
  sieveRing.position.set(rightX, footH + 0.18, 0);

  baseGroup.add(sharedPlinth, tapBox, tapTrim, sieveDrum, sieveRing);
  registerInstrumentPart(root, baseGroup, partsMeta.tds_base_decks, handles);

  // 2. TWIN GRADUATED CYLINDERS, FOAM LOCKS & POWDER (-X, +Z)
  const cylGroup = new THREE.Group();
  [-0.105, 0.105].forEach((ox, idx) => {
    const cx = leftX + ox;
    const h = idx === 0 ? 0.44 : 0.38;
    const r = idx === 0 ? 0.050 : 0.044;
    const cylBase = new THREE.Mesh(new THREE.CylinderGeometry(r + 0.014, r + 0.018, 0.022, 18), slateMat);
    cylBase.position.set(cx, deckY + 0.036, 0);
    const glass = new THREE.Mesh(new THREE.CylinderGeometry(r, r, h, 20, 1, true), glassMat);
    glass.position.set(cx, deckY + 0.048 + h / 2, 0);
    const rim = new THREE.Mesh(new THREE.TorusGeometry(r, 0.005, 6, 20), glassMat);
    rim.rotation.x = Math.PI / 2;
    rim.position.set(cx, deckY + 0.048 + h, 0);
    // Powder column inside cylinder
    const fillH = h * 0.42;
    const powder = new THREE.Mesh(new THREE.CylinderGeometry(r - 0.006, r - 0.006, fillH, 16), powderMat);
    powder.position.set(cx, deckY + 0.048 + fillH / 2, 0);
    // Foam clamping ring
    const foam = new THREE.Mesh(new THREE.TorusGeometry(r + 0.008, 0.010, 8, 18), tealMat);
    foam.rotation.x = Math.PI / 2;
    foam.position.set(cx, deckY + 0.12, 0);
    // Graduation tick bars
    for (let t = 1; t <= 4; t++) {
      const tick = new THREE.Mesh(new THREE.BoxGeometry(0.024, 0.005, 0.005), navyMat);
      tick.position.set(cx, deckY + 0.08 + t * 0.068, r + 0.003);
      cylGroup.add(tick);
    }
    cylGroup.add(cylBase, glass, rim, powder, foam);
  });
  registerInstrumentPart(root, cylGroup, partsMeta.tds_graduated_cylinders, handles);

  // 3. TAPPING ANVIL PLATFORM & LIFT CAM (-X, +Y)
  const tapGroup = new THREE.Group();
  const anvil = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.028, 0.18), steelMat);
  anvil.position.set(leftX, deckY + 0.014, 0);
  // Twin vertical chrome guide rods & cam base collar
  [-0.14, 0.14].forEach((ox) => {
    const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.010, 0.010, 0.24, 10), steelMat);
    shaft.position.set(leftX + ox, deckY + 0.12, -0.095);
    const guideClamp = new THREE.Mesh(new THREE.CylinderGeometry(0.020, 0.020, 0.032, 12), navyMat);
    guideClamp.position.set(leftX + ox, deckY + 0.20, -0.095);
    tapGroup.add(shaft, guideClamp);
  });
  const topBracket = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.026, 0.075), navyMat);
  topBracket.position.set(leftX, deckY + 0.20, -0.085);
  tapGroup.add(anvil, topBracket);
  registerInstrumentPart(root, tapGroup, partsMeta.tds_tapping_platform, handles);

  // 4. 5 STACKED STAINLESS TEST SIEVES & RECEIVER PAN (+X, +Y)
  const sieveGroup = new THREE.Group();
  const basePanY = footH + 0.19;
  const sieveR = 0.175;
  const panH = 0.064;
  // Solid receiver pan
  const receiver = new THREE.Mesh(new THREE.CylinderGeometry(sieveR, sieveR - 0.004, panH, 26), steelDarkMat);
  receiver.position.set(rightX, basePanY + panH / 2, 0);
  sieveGroup.add(receiver);

  // 5 stacked analytical test sieves
  for (let i = 0; i < 5; i++) {
    const sy = basePanY + panH + i * 0.062;
    const mat = i % 2 === 0 ? steelMat : steelDarkMat;
    const drum = new THREE.Mesh(new THREE.CylinderGeometry(sieveR, sieveR, 0.058, 28), mat);
    drum.position.set(rightX, sy + 0.029, 0);
    const bead = new THREE.Mesh(new THREE.TorusGeometry(sieveR + 0.003, 0.0055, 6, 28), navyMat);
    bead.rotation.x = Math.PI / 2;
    bead.position.set(rightX, sy + 0.056, 0);
    const tag = new THREE.Mesh(new THREE.BoxGeometry(0.052, 0.020, 0.008), tealMat);
    tag.position.set(rightX, sy + 0.029, sieveR + 0.003);
    sieveGroup.add(drum, bead, tag);
  }
  registerInstrumentPart(root, sieveGroup, partsMeta.tds_sieve_stack, handles);

  // 5. ACRYLIC CLAMPING LID & LOCKING RODS (+X, +Z)
  const lidGroup = new THREE.Group();
  const lidY = basePanY + panH + 5 * 0.062;
  const clearLid = new THREE.Mesh(new THREE.CylinderGeometry(sieveR + 0.012, sieveR + 0.012, 0.026, 26), glassMat);
  clearLid.position.set(rightX, lidY + 0.013, 0);
  const crossBar = new THREE.Mesh(new THREE.BoxGeometry(sieveR * 2 + 0.08, 0.022, 0.044), navyMat);
  crossBar.position.set(rightX, lidY + 0.036, 0);

  [-0.205, 0.205].forEach((rx) => {
    const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.007, 0.007, 0.44, 8), steelMat);
    rod.position.set(rightX + rx, basePanY + 0.20, 0);
    const starKnob = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.024, 0.024, 8), tealMat);
    starKnob.position.set(rightX + rx, lidY + 0.056, 0);
    lidGroup.add(rod, starKnob);
  });

  lidGroup.add(clearLid, crossBar);
  registerInstrumentPart(root, lidGroup, partsMeta.tds_clamping_lid, handles);

  // 6. DIGITAL TAP COUNTER & SIEVE AMPLITUDE PANELS (+Z)
  const uiGroup = new THREE.Group();
  const tapPivot = new THREE.Group();
  tapPivot.position.set(leftX, footH + 0.11, 0.208);
  tapPivot.rotation.x = -0.26;
  const tapBezel = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.115, 0.024), navyMat);
  const tapLcd = new THREE.Mesh(
    new THREE.PlaneGeometry(0.28, 0.095),
    new THREE.MeshBasicMaterial({ map: createTapPanelTexture() })
  );
  tapLcd.position.set(0, 0, 0.014);
  tapPivot.add(tapBezel, tapLcd);

  const sievePivot = new THREE.Group();
  sievePivot.position.set(rightX, footH + 0.11, 0.228);
  sievePivot.rotation.x = -0.26;
  const sieveBezel = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.115, 0.024), navyMat);
  const sieveLcd = new THREE.Mesh(
    new THREE.PlaneGeometry(0.24, 0.095),
    new THREE.MeshBasicMaterial({ map: createSievePanelTexture() })
  );
  sieveLcd.position.set(0, 0, 0.014);
  sievePivot.add(sieveBezel, sieveLcd);

  uiGroup.add(tapPivot, sievePivot);
  registerInstrumentPart(root, uiGroup, partsMeta.tds_control_panels, handles);

  root.updateMatrixWorld(true);
  const boundingBox = new THREE.Box3().setFromObject(root);
  const triangleCount = countObjectTriangles(root);

  return { root, parts: handles, source: 'procedural', triangleCount, boundingBox };
}
