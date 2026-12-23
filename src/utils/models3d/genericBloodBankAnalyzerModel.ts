import * as THREE from 'three';
import type {
  Instrument3DAssembly,
  Instrument3DCameraPreset,
  Instrument3DPartHandle,
  Instrument3DPartMetadata,
} from '../../types/instrument3DModel';
import { countObjectTriangles, registerInstrumentPart } from '../instrument3DGlbLoader';

export const partsMeta: Record<string, Instrument3DPartMetadata> = {
  bb_workdeck_base: {
    id: 'bb_workdeck_base',
    nameAr: 'قاعدة سطح العمل وهيكل الإلكترونيات',
    nameEn: 'Main Workdeck & Electronics Base',
    roleAr:
      'محطة عمل سريرية عريضة ومنظمة تضم الإلكترونيات وأنظمة السوائل والأمان اللازمة لأتمتة فحوص مصرف الدم والتوافق الدموي ببطاقات الجل.',
    roleEn:
      'Wide organized clinical workdeck housing electronics, fluidics, and deck trays supporting automated ABO/RhD and crossmatch gel-card workflows.',
    specsAr: 'سطح عمل أبيض/كحلي • لمسة عنّابية وفيروزية',
    specsEn: 'White/Navy Workdeck • Burgundy & Teal Accents',
    accentHex: '#881337',
    explodeOffset: [0, 0, 0],
  },
  bb_safety_hood: {
    id: 'bb_safety_hood',
    nameAr: 'الغطاء الأمامي/العلوي الشفاف المفصلي',
    nameEn: 'Hinged Transparent Safety Hood',
    roleAr:
      'غطاء حماية شفاف داكن مفصلي يمنع التلامس مع الذراع الروبوتية ويحمي بطاقات الجل والأنابيب من التلوث أثناء التشغيل الآلي.',
    roleEn:
      'Smoked transparent hinged acrylic canopy safeguarding operators from moving gantries while shielding gel cards from airborne debris.',
    specsAr: 'غطاء أكريليك شفاف • مفصلي خلفي • أمان تشغيلي',
    specsEn: 'Smoked Acrylic Hood • Rear Hinges • Interlocked',
    accentHex: '#38BDF8',
    explodeOffset: [0, 0.22, -0.08],
  },
  bb_xyz_gantry: {
    id: 'bb_xyz_gantry',
    nameAr: 'جسر الذراع الروبوتية XYZ ورأس الماصة',
    nameEn: 'Robotic XYZ Pipetting Gantry & Probe',
    roleAr:
      'ذراع روبوتية ثلاثية المحاور XYZ تحمل رأس ماصة دقيقاً لنقل كريات الدم والمصل إلى ميكروأنابيب بطاقات الجل دون تلوث متبادل.',
    roleEn:
      'Automated three-axis XYZ gantry driving a precision pipetting probe dispensing red cells and plasma into gel-card microtubes.',
    specsAr: 'حركة XYZ دقيقة • رأس ماصة حساس للمستوى',
    specsEn: 'XYZ Robotic Gantry • Level-Sensing Probe',
    accentHex: '#0D9488',
    explodeOffset: [0, 0.26, 0.0],
  },
  bb_gel_card_racks: {
    id: 'bb_gel_card_racks',
    nameAr: 'رفوف بطاقات الجل السداسية ورف أنابيب العينات',
    nameEn: 'Gel-Card Racks & Blood Tube Racks',
    roleAr:
      'رفان مخصّصان لبطاقات الجل الشفافة (6 ميكروأنابيب بأعمدة جل كهرمانية/حمراء) بجوار رف أنابيب عينات الدم الكامل.',
    roleEn:
      'Dual gel-card loading racks holding 6-microtube ID/crossmatch gel cards beside a primary blood-sample tube rack.',
    specsAr: 'بطاقات 6 ميكروأنابيب • جل كهرماني/أحمر',
    specsEn: '6-Microtube Gel Cards • Sample Tube Rack',
    accentHex: '#DC2626',
    explodeOffset: [-0.14, 0.04, 0.18],
  },
  bb_centrifuge_incubator: {
    id: 'bb_centrifuge_incubator',
    nameAr: 'وحدة الطرد المركزي المدمجة وحاضنة الـ 37 °C',
    nameEn: 'Built-In Gel-Card Centrifuge & 37 °C Incubator',
    roleAr:
      'دوّار طرد مركزي مدمج مصغّر لتثقيل التراص الدموي عبر عمود الجل مترافقاً مع كتلة تحضين حرارية منظمة عند 37 °C.',
    roleEn:
      'Integrated compact gel-card centrifuge rotor paired with a regulated 37 °C thermal incubation block for indirect antiglobulin tests.',
    specsAr: 'طرد مركزي مدمج • حاضنة 37.0 °C',
    specsEn: 'Mini Gel-Card Centrifuge • 37 °C Incubator Block',
    accentHex: '#0284C7',
    explodeOffset: [0.12, 0.16, -0.02],
  },
  bb_reader_screen: {
    id: 'bb_reader_screen',
    nameAr: 'كاميرا القراءة الضوئية للبطاقات وشاشة العرض (ABO/RhD)',
    nameEn: 'Optical Card Reader & Touchscreen — ABO/RhD',
    roleAr:
      'كاميرا قراءة ضوئية خلفية تصوّر درجات التراص في أعمدة الجل وترسل النتيجة فوراً إلى شاشة العرض على شكل مصفوفة ABO/RhD.',
    roleEn:
      'Backlit optical camera interpreting agglutination bands inside each gel column and reporting the ABO/RhD crossmatch matrix onscreen.',
    specsAr: 'قراءة تراص ضوئية • مصفوفة ABO/RhD/XM',
    specsEn: 'Optical Agglutination Reader • ABO/RhD Matrix',
    accentHex: '#06B6D4',
    explodeOffset: [0.14, 0.04, 0.20],
  },
};

export const cameraPreset: Instrument3DCameraPreset = {
  viewDirection: [1.55, 1.25, 3.25],
  fovDeg: 36,
  targetHeightFill: 0.64,
  usableHeightMarginFactor: 0.94,
  targetWidthFill: 0.87,
};

function createBloodBankScreenTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 240;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#071422';
    ctx.fillRect(0, 0, 512, 240);
    ctx.strokeStyle = '#06b6d4';
    ctx.lineWidth = 5;
    ctx.strokeRect(8, 8, 496, 224);

    ctx.fillStyle = '#f43f5e';
    ctx.font = 'bold 20px ui-monospace, monospace';
    ctx.fillText('BLOOD BANK • GEL-CARD MATRIX', 24, 42);

    // 6-column ABO/RhD gel card indicator
    const labels = ['A', 'B', 'AB', 'D', 'Ctrl', 'XM'];
    const pos = [true, false, true, true, false, false];
    labels.forEach((lbl, i) => {
      const x = 32 + i * 74;
      ctx.fillStyle = '#1e293b';
      ctx.fillRect(x, 66, 56, 108);
      ctx.fillStyle = pos[i] ? '#ef4444' : '#f59e0b';
      if (pos[i]) {
        ctx.fillRect(x + 8, 76, 40, 22);
      } else {
        ctx.fillRect(x + 8, 146, 40, 18);
      }
      ctx.fillStyle = '#e0f2fe';
      ctx.font = 'bold 20px ui-monospace, monospace';
      ctx.fillText(lbl, x + 14, 198);
    });

    ctx.fillStyle = '#22c55e';
    ctx.font = 'bold 22px ui-monospace, monospace';
    ctx.fillText('RESULT: A RhD (+)  •  COMPATIBLE', 24, 226);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  return tex;
}

export function build(): Instrument3DAssembly {
  const root = new THREE.Group();
  root.name = 'generic_blood_bank_analyzer_procedural';
  const handles: Instrument3DPartHandle[] = [];

  // Shared materials
  const bodyWhite = new THREE.MeshStandardMaterial({
    color: '#eef2f6',
    roughness: 0.4,
    metalness: 0.08,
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
  const burgundyAccent = new THREE.MeshStandardMaterial({
    color: '#881337',
    roughness: 0.35,
    metalness: 0.18,
  });
  const steelMat = new THREE.MeshStandardMaterial({
    color: '#c2ccd6',
    roughness: 0.24,
    metalness: 0.86,
  });
  const rubberBlack = new THREE.MeshStandardMaterial({
    color: '#151e29',
    roughness: 0.85,
    metalness: 0.05,
  });
  const hoodAcrylic = new THREE.MeshStandardMaterial({
    color: '#0f2942',
    transparent: true,
    opacity: 0.28,
    roughness: 0.08,
    metalness: 0.12,
    depthWrite: false,
  });
  const clearPlastic = new THREE.MeshStandardMaterial({
    color: '#e0f2fe',
    transparent: true,
    opacity: 0.38,
    roughness: 0.1,
    metalness: 0.05,
    depthWrite: false,
  });
  const gelAmber = new THREE.MeshStandardMaterial({
    color: '#f59e0b',
    roughness: 0.35,
  });
  const gelRed = new THREE.MeshStandardMaterial({
    color: '#dc2626',
    roughness: 0.35,
  });

  // ── 1) Main Workdeck & Electronics Base (fixed) ──────────────────
  const baseGroup = new THREE.Group();
  baseGroup.name = 'bb_workdeck_base';

  const footGeo = new THREE.CylinderGeometry(0.032, 0.036, 0.02, 14);
  for (const [fx, fz] of [
    [-0.44, -0.22],
    [0.44, -0.22],
    [-0.44, 0.22],
    [0.44, 0.22],
  ]) {
    const foot = new THREE.Mesh(footGeo, rubberBlack);
    foot.position.set(fx, 0.01, fz);
    baseGroup.add(foot);
  }

  // Wide clinical deck (width = 1.00 for clean mobile framing)
  const plinth = new THREE.Mesh(new THREE.BoxGeometry(1.00, 0.085, 0.56), navyShell);
  plinth.position.set(0, 0.062, 0);
  baseGroup.add(plinth);

  const deckSurface = new THREE.Mesh(new THREE.BoxGeometry(0.98, 0.045, 0.54), bodyWhite);
  deckSurface.position.set(0, 0.125, 0);
  baseGroup.add(deckSurface);

  // Rear structural spine wall
  const rearWall = new THREE.Mesh(new THREE.BoxGeometry(0.98, 0.36, 0.10), bodyWhite);
  rearWall.position.set(0, 0.32, -0.22);
  baseGroup.add(rearWall);

  // Side accent strips
  const frontTrim = new THREE.Mesh(new THREE.BoxGeometry(0.96, 0.016, 0.018), burgundyAccent);
  frontTrim.position.set(0, 0.125, 0.272);
  baseGroup.add(frontTrim);

  const topRailTrim = new THREE.Mesh(new THREE.BoxGeometry(0.98, 0.018, 0.024), tealAccent);
  topRailTrim.position.set(0, 0.505, -0.18);
  baseGroup.add(topRailTrim);

  registerInstrumentPart(root, baseGroup, partsMeta.bb_workdeck_base, handles);

  // ── 2) Hinged Transparent Safety Hood (+Y, -Z) ───────────────────
  const hoodGroup = new THREE.Group();
  hoodGroup.name = 'bb_safety_hood';

  const topGlass = new THREE.Mesh(new THREE.BoxGeometry(0.94, 0.018, 0.42), hoodAcrylic);
  topGlass.position.set(0, 0.49, 0.04);
  hoodGroup.add(topGlass);

  const frontGlass = new THREE.Mesh(new THREE.BoxGeometry(0.94, 0.34, 0.016), hoodAcrylic);
  frontGlass.position.set(0, 0.32, 0.25);
  hoodGroup.add(frontGlass);

  // Side glass cheeks
  const cheekGeo = new THREE.BoxGeometry(0.016, 0.34, 0.42);
  const cL = new THREE.Mesh(cheekGeo, hoodAcrylic);
  cL.position.set(-0.465, 0.32, 0.04);
  const cR = new THREE.Mesh(cheekGeo, hoodAcrylic);
  cR.position.set(0.465, 0.32, 0.04);
  hoodGroup.add(cL, cR);

  // Slim grab handle bar
  const handle = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.018, 0.022), tealAccent);
  handle.position.set(0, 0.185, 0.265);
  hoodGroup.add(handle);

  registerInstrumentPart(root, hoodGroup, partsMeta.bb_safety_hood, handles);

  // ── 3) Robotic XYZ Pipetting Gantry & Probe (+Y) ─────────────────
  const gantryGroup = new THREE.Group();
  gantryGroup.name = 'bb_xyz_gantry';

  const xRail = new THREE.Mesh(new THREE.BoxGeometry(0.86, 0.036, 0.048), steelMat);
  xRail.position.set(0, 0.43, -0.10);
  gantryGroup.add(xRail);

  const yArm = new THREE.Mesh(new THREE.BoxGeometry(0.048, 0.034, 0.28), navyShell);
  yArm.position.set(-0.14, 0.42, 0.03);
  gantryGroup.add(yArm);

  const zHead = new THREE.Mesh(new THREE.BoxGeometry(0.052, 0.095, 0.052), tealAccent);
  zHead.position.set(-0.14, 0.39, 0.12);
  gantryGroup.add(zHead);

  const probe = new THREE.Mesh(new THREE.CylinderGeometry(0.005, 0.004, 0.11, 10), steelMat);
  probe.position.set(-0.14, 0.295, 0.12);
  gantryGroup.add(probe);

  registerInstrumentPart(root, gantryGroup, partsMeta.bb_xyz_gantry, handles);

  // ── 4) Gel-Card Racks & Blood Tube Racks (-X, +Z) ────────────────
  const rackGroup = new THREE.Group();
  rackGroup.name = 'bb_gel_card_racks';

  // Two gel-card racks on left workdeck
  for (const rz of [-0.02, 0.12]) {
    const rack = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.028, 0.075), navyShell);
    rack.position.set(-0.26, 0.16, rz);
    rackGroup.add(rack);

    // 4 gel cards per rack (each showing 6 microtube gel columns)
    for (let c = 0; c < 4; c++) {
      const cx = -0.37 + c * 0.074;
      const card = new THREE.Mesh(new THREE.BoxGeometry(0.012, 0.085, 0.095), clearPlastic);
      card.position.set(cx, 0.21, rz);
      rackGroup.add(card);

      for (let t = 0; t < 6; t++) {
        const tz = rz - 0.035 + t * 0.014;
        const col = new THREE.Mesh(
          new THREE.CylinderGeometry(0.005, 0.0045, 0.048, 8),
          (c + t) % 2 === 0 ? gelAmber : gelRed
        );
        col.position.set(cx, 0.198, tz);
        rackGroup.add(col);
      }
    }
  }

  // Primary blood tube rack beside gel cards
  const tubeRack = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.036, 0.088), steelMat);
  tubeRack.position.set(-0.02, 0.164, 0.14);
  rackGroup.add(tubeRack);
  for (let i = 0; i < 4; i++) {
    const tx = -0.075 + i * 0.037;
    const tube = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.115, 10), clearPlastic);
    tube.position.set(tx, 0.22, 0.14);
    const blood = new THREE.Mesh(new THREE.CylinderGeometry(0.01, 0.01, 0.06, 10), gelRed);
    blood.position.set(tx, 0.195, 0.14);
    const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.013, 0.013, 0.018, 10), burgundyAccent);
    cap.position.set(tx, 0.28, 0.14);
    rackGroup.add(tube, blood, cap);
  }

  registerInstrumentPart(root, rackGroup, partsMeta.bb_gel_card_racks, handles);

  // ── 5) Built-In Centrifuge & 37 °C Incubator (+X, +Y) ────────────
  const centGroup = new THREE.Group();
  centGroup.name = 'bb_centrifuge_incubator';

  // Mini gel-card centrifuge bowl & rotor
  const bowl = new THREE.Mesh(new THREE.CylinderGeometry(0.115, 0.12, 0.095, 22), navyShell);
  bowl.position.set(0.28, 0.192, -0.03);
  centGroup.add(bowl);

  const rotor = new THREE.Mesh(new THREE.CylinderGeometry(0.088, 0.088, 0.026, 18), steelMat);
  rotor.position.set(0.28, 0.232, -0.03);
  centGroup.add(rotor);

  // 4 tilted card buckets inside rotor
  for (let i = 0; i < 4; i++) {
    const a = (i * Math.PI) / 2;
    const slot = new THREE.Mesh(new THREE.BoxGeometry(0.044, 0.052, 0.016), tealAccent);
    slot.position.set(0.28 + Math.cos(a) * 0.062, 0.252, -0.03 + Math.sin(a) * 0.062);
    slot.rotation.y = -a + Math.PI / 2;
    slot.rotation.x = 0.25;
    centGroup.add(slot);
  }

  // Adjacent 37 °C thermal incubator block
  const incBlock = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.068, 0.16), steelMat);
  incBlock.position.set(0.09, 0.18, -0.04);
  centGroup.add(incBlock);

  registerInstrumentPart(root, centGroup, partsMeta.bb_centrifuge_incubator, handles);

  // ── 6) Optical Card Reader & Touchscreen — ABO/RhD (+X, +Z) ──────
  const readGroup = new THREE.Group();
  readGroup.name = 'bb_reader_screen';

  const camBar = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.14, 0.09), navyShell);
  camBar.position.set(0.22, 0.215, 0.16);
  readGroup.add(camBar);

  const bezel = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.135, 0.028), navyShell);
  bezel.position.set(0.32, 0.23, 0.27);
  bezel.rotation.x = -0.35;
  readGroup.add(bezel);

  const lcd = new THREE.Mesh(
    new THREE.PlaneGeometry(0.236, 0.112),
    new THREE.MeshBasicMaterial({ map: createBloodBankScreenTexture() })
  );
  lcd.position.set(0.32, 0.234, 0.286);
  lcd.rotation.x = -0.35;
  readGroup.add(lcd);

  registerInstrumentPart(root, readGroup, partsMeta.bb_reader_screen, handles);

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
