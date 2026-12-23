import * as THREE from 'three';
import type {
  Instrument3DAssembly,
  Instrument3DCameraPreset,
  Instrument3DPartHandle,
  Instrument3DPartMetadata,
} from '../../types/instrument3DModel';
import { countObjectTriangles, registerInstrumentPart } from '../instrument3DGlbLoader';

export const partsMeta: Record<string, Instrument3DPartMetadata> = {
  lal_chassis_base: {
    id: 'lal_chassis_base',
    nameAr: 'الهيكل الخارجي وقاعدة القارئ',
    nameEn: 'Outer Reader Chassis & Base',
    roleAr:
      'هيكل مكتبي أنيق ومنخفض الارتفاع يضم حجرة قراءة الصفيحات الميكروية المعزولة حرارياً وميكانيكياً لإجراء فحوص الذيفانات الداخلية (LAL / rFC — USP <85>).',
    roleEn:
      'Low-profile benchtop chassis housing the insulated microplate reading chamber engineered for kinetic LAL and rFC endotoxin testing (USP <85>).',
    specsAr: 'هيكل أبيض/فضي • قاعدة ثابتة • لمسة فيروزية مائية',
    specsEn: 'White/Silver Chassis • Insulated Chamber • Low Profile',
    accentHex: '#1E293B',
    explodeOffset: [0, 0, 0],
  },
  lal_drawer_plate: {
    id: 'lal_drawer_plate',
    nameAr: 'الدرج الأمامي الآلي وصفيحة الـ 96 بئراً الشفافة',
    nameEn: 'Motorized Drawer & 96-Well Endotoxin Microplate',
    roleAr:
      'درج تحميل آلي يبرز إلى الأمام حاملاً صفيحة ميكروية قياسية من 96 بئراً خالية من الذيفانات لوضع عينات الحقن والمعايير وضوابط الاسترداد.',
    roleEn:
      'Motorized front carrier tray holding a clear 96-well pyrogen-free microplate arranged for standards, samples, and positive product controls.',
    specsAr: 'صفيحة 96 بئراً • تحميل آلي • استجابة لونية/فلورية',
    specsEn: '96-Well Microplate • Motorized Tray • Chromogenic/rFC',
    accentHex: '#06B6D4',
    explodeOffset: [0, 0.0, 0.24],
  },
  lal_service_lid: {
    id: 'lal_service_lid',
    nameAr: 'الغطاء العلوي المفصلي لخدمة البصريات',
    nameEn: 'Hinged Optical Service Lid',
    roleAr:
      'غطاء علوي مفصلي محكم يمنع دخول الضوء المحيط أثناء القراءة الحركية ويتيح الوصول السريع لخدمة عجلة المرشحات ومصدر الضوء.',
    roleEn:
      'Hinged light-tight upper service lid blocking ambient interference during kinetic reads while permitting quick optical maintenance.',
    specsAr: 'مانع للضوء • مفصلي • سهل الصيانة',
    specsEn: 'Light-Tight Cover • Hinged Service Access',
    accentHex: '#38BDF8',
    explodeOffset: [0, 0.20, -0.08],
  },
  lal_incubator_block: {
    id: 'lal_incubator_block',
    nameAr: 'كتلة التحضين الحرارية 37.0 °C وآلية التحريك',
    nameEn: '37.0 °C Incubator Block & Orbital Shake Drive',
    roleAr:
      'كتلة تسخين وتحضين حرارية متجانسة تضبط حرارة الصفيحة بدقة عند 37.0 °C بالترافق مع محرّك تحريك مداري لطيف لضمان ثبات التفاعل الإنزيمي.',
    roleEn:
      'Precision-regulated 37.0 °C thermal incubator block coupled to a gentle orbital shake mechanism stabilizing enzymatic LAL kinetics.',
    specsAr: 'حرارة 37.0 °C ±0.2 °C • تحريك مداري لطيف',
    specsEn: '37.0 °C Thermal Block • Orbital Shake Drive',
    accentHex: '#0D9488',
    explodeOffset: [-0.14, 0.16, 0.0],
  },
  lal_optical_head: {
    id: 'lal_optical_head',
    nameAr: 'مصدر الضوء وعجلة المرشحات وكاشف الفلورة/الامتصاص',
    nameEn: 'Light Source, Filter Wheel & PMT/Photodiode Head',
    roleAr:
      'منظومة بصرية مزدوجة تشمل مصدر ضوء وعجلة مرشحات (405 nm لـ LAL الحركي والفلورة لـ rFC) وكاشف فوتوديود/PMT عالي الحساسية.',
    roleEn:
      'Optical read engine combining excitation lamp, multi-position filter wheel (405 nm / rFC fluorescence), and sensitive PMT/photodiode detector.',
    specsAr: 'مرشحات 405 nm / rFC • كاشف PMT عالي الدقة',
    specsEn: '405 nm / rFC Filter Wheel • PMT / Photodiode Detector',
    accentHex: '#0284C7',
    explodeOffset: [0, 0.24, 0.02],
  },
  lal_touchscreen_console: {
    id: 'lal_touchscreen_console',
    nameAr: 'لوحة التحكم والشاشة الأمامية (EU/mL / USP <85>)',
    nameEn: 'Touchscreen Console — EU/mL / USP <85>',
    roleAr:
      'واجهة أمامية مائلة تعرض تركيز الذيفانات (0.042 EU/mL) ونسبة الاسترداد (% Spike Recovery) وحالة الاختبار وفق USP <85>.',
    roleEn:
      'Angled front touchscreen displaying endotoxin result (0.042 EU/mL), % spike recovery, temperature setpoint, and USP <85> PASS status.',
    specsAr: '0.042 EU/mL • استرداد 98.5% • USP <85>',
    specsEn: '0.042 EU/mL • 98.5% Spike Rec • USP <85>',
    accentHex: '#0D9488',
    explodeOffset: [0.14, 0.02, 0.22],
  },
};

export const cameraPreset: Instrument3DCameraPreset = {
  viewDirection: [1.80, 1.25, 2.95],
  fovDeg: 36,
  targetHeightFill: 0.62,
  usableHeightMarginFactor: 0.94,
  targetWidthFill: 0.85,
};

function createMicroplate96Texture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 340;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#dceff7';
    ctx.fillRect(0, 0, 512, 340);
    ctx.strokeStyle = '#64748b';
    ctx.lineWidth = 6;
    ctx.strokeRect(4, 4, 504, 332);

    const cols = 12;
    const rows = 8;
    const padX = 28;
    const padY = 26;
    const stepX = (512 - padX * 2) / (cols - 1);
    const stepY = (340 - padY * 2) / (rows - 1);

    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const x = padX + c * stepX;
        const y = padY + r * stepY;
        const isYellow = c < 4 || (c >= 4 && c < 8 && r < 4);
        ctx.fillStyle = isYellow
          ? r % 2 === 0
            ? '#facc15'
            : '#fde68a'
          : '#bae6fd';
        ctx.beginPath();
        ctx.arc(x, y, 13, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#64748b';
        ctx.lineWidth = 2;
        ctx.stroke();
      }
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  return tex;
}

function createLalScreenTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 176;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#071522';
    ctx.fillRect(0, 0, 512, 176);
    ctx.strokeStyle = '#06b6d4';
    ctx.lineWidth = 5;
    ctx.strokeRect(6, 6, 500, 164);

    ctx.fillStyle = '#2dd4bf';
    ctx.font = 'bold 20px ui-monospace, monospace';
    ctx.fillText('LAL / rFC KINETIC • USP <85>', 22, 38);

    ctx.fillStyle = '#e0f2fe';
    ctx.font = 'bold 42px ui-monospace, monospace';
    ctx.fillText('0.042 EU/mL', 22, 98);

    ctx.fillStyle = '#22c55e';
    ctx.font = 'bold 24px ui-monospace, monospace';
    ctx.fillText('SPIKE REC: 98.5% • PASS', 22, 144);

    ctx.fillStyle = '#38bdf8';
    ctx.font = 'bold 24px ui-monospace, monospace';
    ctx.fillText('37.0°C', 388, 92);
    ctx.fillText('405 nm', 388, 128);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  return tex;
}

export function build(): Instrument3DAssembly {
  const root = new THREE.Group();
  root.name = 'generic_lal_endotoxin_reader_procedural';
  const handles: Instrument3DPartHandle[] = [];

  // Shared materials
  const bodyWhite = new THREE.MeshStandardMaterial({
    color: '#eef2f6',
    roughness: 0.4,
    metalness: 0.08,
  });
  const bodySilver = new THREE.MeshStandardMaterial({
    color: '#cbd5e1',
    roughness: 0.34,
    metalness: 0.5,
  });
  const navyShell = new THREE.MeshStandardMaterial({
    color: '#1b2b42',
    roughness: 0.46,
    metalness: 0.25,
  });
  const tealAccent = new THREE.MeshStandardMaterial({
    color: '#0d9488',
    roughness: 0.3,
    metalness: 0.24,
  });
  const steelMat = new THREE.MeshStandardMaterial({
    color: '#c2ccd6',
    roughness: 0.24,
    metalness: 0.85,
  });
  const brassMat = new THREE.MeshStandardMaterial({
    color: '#ca8a04',
    roughness: 0.34,
    metalness: 0.72,
  });
  const rubberBlack = new THREE.MeshStandardMaterial({
    color: '#151e29',
    roughness: 0.85,
    metalness: 0.05,
  });
  const plateEdgeMat = new THREE.MeshStandardMaterial({
    color: '#e0f2fe',
    transparent: true,
    opacity: 0.55,
    roughness: 0.14,
    metalness: 0.05,
    depthWrite: false,
  });

  // ── 1) Outer Reader Chassis & Base (fixed) ───────────────────────
  const baseGroup = new THREE.Group();
  baseGroup.name = 'lal_chassis_base';

  // Rubber feet grounded at y = 0
  const footGeo = new THREE.CylinderGeometry(0.032, 0.036, 0.022, 14);
  for (const [fx, fz] of [
    [-0.31, -0.22],
    [0.31, -0.22],
    [-0.31, 0.22],
    [0.31, 0.22],
  ]) {
    const foot = new THREE.Mesh(footGeo, rubberBlack);
    foot.position.set(fx, 0.011, fz);
    baseGroup.add(foot);
  }

  // Lower navy plinth
  const plinth = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.072, 0.58), navyShell);
  plinth.position.set(0, 0.058, 0);
  baseGroup.add(plinth);

  // Rear main shell + left/right side walls framing the drawer & optical bay
  const rearWall = new THREE.Mesh(new THREE.BoxGeometry(0.74, 0.28, 0.22), bodyWhite);
  rearWall.position.set(0, 0.23, -0.17);
  baseGroup.add(rearWall);

  const sideGeo = new THREE.BoxGeometry(0.10, 0.26, 0.34);
  const sideL = new THREE.Mesh(sideGeo, bodyWhite);
  sideL.position.set(-0.32, 0.22, 0.11);
  const sideR = new THREE.Mesh(sideGeo, bodyWhite);
  sideR.position.set(0.32, 0.22, 0.11);
  baseGroup.add(sideL, sideR);

  // Aqua-teal side accent strips
  const stripGeo = new THREE.BoxGeometry(0.012, 0.022, 0.54);
  const stL = new THREE.Mesh(stripGeo, tealAccent);
  stL.position.set(-0.376, 0.135, 0);
  const stR = new THREE.Mesh(stripGeo, tealAccent);
  stR.position.set(0.376, 0.135, 0);
  baseGroup.add(stL, stR);

  // Dark inner reading bay floor
  const bayFloor = new THREE.Mesh(new THREE.BoxGeometry(0.54, 0.024, 0.38), navyShell);
  bayFloor.position.set(0, 0.105, 0.08);
  baseGroup.add(bayFloor);

  registerInstrumentPart(root, baseGroup, partsMeta.lal_chassis_base, handles);

  // ── 2) Motorized Drawer & 96-Well Endotoxin Microplate (+Z) ──────
  const drawerGroup = new THREE.Group();
  drawerGroup.name = 'lal_drawer_plate';

  // Partially extended metallic drawer tray
  const tray = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.022, 0.34), steelMat);
  tray.position.set(-0.02, 0.138, 0.18);
  drawerGroup.add(tray);

  const trayFront = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.068, 0.028), navyShell);
  trayFront.position.set(-0.02, 0.155, 0.355);
  drawerGroup.add(trayFront);

  const trayAccent = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.012, 0.012), tealAccent);
  trayAccent.position.set(-0.02, 0.178, 0.37);
  drawerGroup.add(trayAccent);

  // Clear 96-well microplate rendered cleanly with CanvasTexture grid
  const plateTex = createMicroplate96Texture();
  const plate = new THREE.Mesh(
    new THREE.BoxGeometry(0.36, 0.032, 0.24),
    [
      plateEdgeMat,
      plateEdgeMat,
      new THREE.MeshBasicMaterial({ map: plateTex }),
      plateEdgeMat,
      plateEdgeMat,
      plateEdgeMat,
    ]
  );
  plate.position.set(-0.02, 0.165, 0.185);
  drawerGroup.add(plate);

  registerInstrumentPart(root, drawerGroup, partsMeta.lal_drawer_plate, handles);

  // ── 3) Hinged Optical Service Lid (+Y, -Z) ───────────────────────
  const lidGroup = new THREE.Group();
  lidGroup.name = 'lal_service_lid';

  const topLid = new THREE.Mesh(new THREE.BoxGeometry(0.75, 0.052, 0.44), bodySilver);
  topLid.position.set(0, 0.365, -0.05);
  lidGroup.add(topLid);

  const lidTrim = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.018, 0.032), tealAccent);
  lidTrim.position.set(0, 0.365, 0.175);
  lidGroup.add(lidTrim);

  // Hinges along rear edge
  const hingeGeo = new THREE.CylinderGeometry(0.014, 0.014, 0.075, 12);
  for (const hx of [-0.24, 0.24]) {
    const h = new THREE.Mesh(hingeGeo, navyShell);
    h.rotation.z = Math.PI / 2;
    h.position.set(hx, 0.365, -0.275);
    lidGroup.add(h);
  }

  registerInstrumentPart(root, lidGroup, partsMeta.lal_service_lid, handles);

  // ── 4) 37.0 °C Incubator Block & Orbital Shake Drive (-X, +Y) ────
  const incGroup = new THREE.Group();
  incGroup.name = 'lal_incubator_block';

  const heatBlock = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.052, 0.24), bodySilver);
  heatBlock.position.set(-0.10, 0.195, -0.01);
  incGroup.add(heatBlock);

  // Brass heater element rods & orbital eccentric drive puck
  for (const rz of [-0.07, 0.05]) {
    const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.011, 0.011, 0.30, 12), brassMat);
    rod.rotation.z = Math.PI / 2;
    rod.position.set(-0.10, 0.195, rz);
    incGroup.add(rod);
  }

  const motorPuck = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.058, 0.068, 18), navyShell);
  motorPuck.position.set(-0.20, 0.255, -0.06);
  incGroup.add(motorPuck);

  registerInstrumentPart(root, incGroup, partsMeta.lal_incubator_block, handles);

  // ── 5) Light Source, Filter Wheel & PMT/Photodiode Head (+Y) ─────
  const optGroup = new THREE.Group();
  optGroup.name = 'lal_optical_head';

  const lampBox = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.088, 0.12), navyShell);
  lampBox.position.set(-0.14, 0.295, 0.06);
  optGroup.add(lampBox);

  // Filter wheel disc with 6 color-coded optical filters (405 nm / rFC)
  const wheel = new THREE.Mesh(new THREE.CylinderGeometry(0.078, 0.078, 0.02, 22), steelMat);
  wheel.position.set(0.02, 0.30, 0.06);
  optGroup.add(wheel);

  const filterColors = ['#3b82f6', '#06b6d4', '#10b981', '#eab308', '#a855f7', '#0ea5e9'];
  filterColors.forEach((hex, i) => {
    const a = (i * Math.PI * 2) / 6;
    const f = new THREE.Mesh(
      new THREE.CylinderGeometry(0.015, 0.015, 0.024, 12),
      new THREE.MeshStandardMaterial({ color: hex, roughness: 0.2, metalness: 0.15 })
    );
    f.position.set(0.02 + Math.cos(a) * 0.048, 0.30, 0.06 + Math.sin(a) * 0.048);
    optGroup.add(f);
  });

  // PMT / photodiode read head
  const pmtHead = new THREE.Mesh(new THREE.CylinderGeometry(0.044, 0.048, 0.095, 18), tealAccent);
  pmtHead.position.set(0.16, 0.295, 0.06);
  optGroup.add(pmtHead);

  registerInstrumentPart(root, optGroup, partsMeta.lal_optical_head, handles);

  // ── 6) Touchscreen Console (EU/mL / USP <85>) (+X, +Z) ───────────
  const uiGroup = new THREE.Group();
  uiGroup.name = 'lal_touchscreen_console';

  const bezel = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.125, 0.036), navyShell);
  bezel.position.set(0.16, 0.298, 0.245);
  bezel.rotation.x = -0.58;
  uiGroup.add(bezel);

  const lcd = new THREE.Mesh(
    new THREE.PlaneGeometry(0.29, 0.10),
    new THREE.MeshBasicMaterial({ map: createLalScreenTexture() })
  );
  lcd.position.set(0.16, 0.308, 0.262);
  lcd.rotation.x = -0.58;
  uiGroup.add(lcd);

  registerInstrumentPart(root, uiGroup, partsMeta.lal_touchscreen_console, handles);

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
