import * as THREE from 'three';
import type {
  Instrument3DAssembly,
  Instrument3DCameraPreset,
  Instrument3DPartHandle,
  Instrument3DPartMetadata,
} from '../../types/instrument3DModel';
import { countObjectTriangles, registerInstrumentPart } from '../instrument3DGlbLoader';

export const partsMeta: Record<string, Instrument3DPartMetadata> = {
  el_tank_base: {
    id: 'el_tank_base',
    nameAr: 'خزان المحلول المنظّم وأقطاب الأسلاك وقاعدة مزوّد الطاقة',
    nameEn: 'Buffer Tank, Wire Electrodes & Power Supply Base',
    roleAr:
      'القاعدة الموحّدة وخزان الفصل الأكريليكي الشفاف المملوء بمحلول TAE/TBE المنظّم مع سلكي الأقطاب البلاتينية الموصلين للمصعد (+) والمهبط (−).',
    roleEn:
      'Unified benchtop deck and clear acrylic submarine buffer tank housing TAE/TBE buffer reservoirs and dual platinum wire electrodes (+/−).',
    specsAr: 'أكريليك شفاف • أقطاب بلاتين • قاعدة موحّدة',
    specsEn: 'Clear Acrylic Tank • Platinum Wires • Unified Deck',
    accentHex: '#1E293B',
    explodeOffset: [0, 0, 0],
  },
  el_lid_leads: {
    id: 'el_lid_leads',
    nameAr: 'الغطاء الشفاف الآمن وأسلاك الموز المرمّزة لونياً',
    nameEn: 'Interlocked Clear Lid & Color-Coded Banana Leads',
    roleAr:
      'غطاء أمان شفاف مزوّد بآلية فصل تلقائي للتيار عند فتحه، مع سلكي توصيل أحمر للمصعد (+) وأسود للمهبط (−) لحماية المستخدم من الجهد العالي.',
    roleEn:
      'Safety-interlocked clear acrylic lid with shrouded red anode (+) and black cathode (−) banana power leads cutting HV immediately when lifted.',
    specsAr: 'قفل أمان HV • سلك أحمر (+) وأسود (−)',
    specsEn: 'HV Safety Interlock • Red (+)/Black (−) Leads',
    accentHex: '#EF4444',
    explodeOffset: [0, 0.22, 0.06],
  },
  el_tray_comb: {
    id: 'el_tray_comb',
    nameAr: 'صينية الهلام الشفافة للأشعة فوق البنفسجية ومشط الآبار',
    nameEn: 'UV-Transparent Gel Tray & Sample Comb',
    roleAr:
      'صينية صب وحمل هلام منفذة للأشعة فوق البنفسجية والضوء الأزرق مع مشط ذي أسنان دقيقة لتشكيل آبار تحميل عينات DNA/RNA.',
    roleEn:
      'UV-transparent casting tray supporting the agarose gel slab alongside a precision 10-tooth comb for forming sample loading wells.',
    specsAr: 'صينية منفذة للأشعة • مشط 10 آبار',
    specsEn: 'UV-Transparent Tray • 10-Well Comb',
    accentHex: '#0284C7',
    explodeOffset: [-0.12, 0.06, 0.16],
  },
  el_agarose_gel: {
    id: 'el_agarose_gel',
    nameAr: 'قالب هلام الآجاروز وسلّم وحزم الـ DNA',
    nameEn: 'Agarose Gel Slab & DNA Ladder/Bands',
    roleAr:
      'هلام آجاروز مائل للزرقة يعمل كمصفاة جزيئية لفصل شظايا الـ DNA حسب الحجم (bp) وإظهار سلّم الوزن الجزيئي وحزم نواتج PCR المتألقة.',
    roleEn:
      'Translucent faint-blue agarose gel matrix acting as a molecular sieve separating DNA fragments by size (bp) with glowing ladder and PCR bands.',
    specsAr: 'آجاروز 1.0–2.5% • سلّم 100bp / 1kb • حزم متألقة',
    specsEn: '1.0–2.5% Agarose • 100bp/1kb Ladder • Fluorescent Bands',
    accentHex: '#06B6D4',
    explodeOffset: [-0.12, 0.16, 0.02],
  },
  el_power_supply: {
    id: 'el_power_supply',
    nameAr: 'مزوّد الطاقة الرقمي للرحلان الكهربائي (V/mA/Timer)',
    nameEn: 'Digital Electrophoresis Power Supply (V/mA/Timer)',
    roleAr:
      'وحدة تغذية رقمية مبرمجة توفّر جهداً وتياراً ثابتَين مع مؤقت تشغيل ومنافذ توصيل معزولة لحزم الفصل السريع والآمن.',
    roleEn:
      'Programmable constant-voltage/current digital power supply featuring an integrated timer, recessed safety sockets, and high-contrast display.',
    specsAr: '120 V / 400 mA / 35 min • منافذ معزولة',
    specsEn: '120 V / 400 mA / 35 min • Shrouded HV Jacks',
    accentHex: '#0D9488',
    explodeOffset: [0.14, 0.0, 0.12],
  },
  el_transilluminator: {
    id: 'el_transilluminator',
    nameAr: 'درج المضيء السفلي بتقنية LED الزرقاء',
    nameEn: 'Mini Blue-LED Transilluminator Drawer',
    roleAr:
      'وحدة إضاءة خلفية مدمجة أسفل الخزان تعتمد مصابيح LED زرقاء آمنة (~470 nm) لإظهار حزم DNA الملوّنة دون الإضرار بالعينة أو المستخدم.',
    roleEn:
      'Slide-out blue-LED (~470 nm) transilluminator drawer under the gel deck illuminating stained DNA bands safely without UV DNA nicking.',
    specsAr: 'إضاءة LED زرقاء 470 nm • درج منزلق',
    specsEn: '470 nm Blue-LED Backlight • Slide-Out Drawer',
    accentHex: '#38BDF8',
    explodeOffset: [-0.08, 0.02, 0.24],
  },
};

export const cameraPreset: Instrument3DCameraPreset = {
  viewDirection: [1.75, 1.35, 3.15],
  fovDeg: 36,
  targetHeightFill: 0.56,
  usableHeightMarginFactor: 0.92,
  targetWidthFill: 0.88,
};

function createPowerSupplyScreenTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 128;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#071422';
    ctx.fillRect(0, 0, 256, 128);
    ctx.strokeStyle = '#14b8a6';
    ctx.lineWidth = 3;
    ctx.strokeRect(4, 4, 248, 120);

    ctx.fillStyle = '#0f293a';
    ctx.fillRect(8, 8, 240, 22);
    ctx.fillStyle = '#5eead4';
    ctx.font = 'bold 12px monospace';
    ctx.fillText('ELECTRO-PS 300  ● RUN', 14, 23);

    ctx.fillStyle = '#38bdf8';
    ctx.font = 'bold 30px monospace';
    ctx.fillText('120 V', 18, 66);

    ctx.fillStyle = '#2dd4bf';
    ctx.font = 'bold 20px monospace';
    ctx.fillText('400 mA', 132, 62);

    ctx.fillStyle = '#f8fafc';
    ctx.font = 'bold 18px monospace';
    ctx.fillText('35 min', 18, 102);

    ctx.fillStyle = '#94a3b8';
    ctx.font = '12px monospace';
    ctx.fillText('CONST-V • TAE 1×', 112, 100);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createAgaroseGelBandsTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 192;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createLinearGradient(0, 0, 0, 192);
    grad.addColorStop(0, '#0f2a44');
    grad.addColorStop(1, '#12385a');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 256, 192);

    // Subtle well indentations along the top (-Z)
    for (let lane = 0; lane < 8; lane++) {
      const x = 16 + lane * 29;
      ctx.fillStyle = '#071726';
      ctx.fillRect(x, 12, 18, 9);
      ctx.strokeStyle = '#38bdf8';
      ctx.lineWidth = 1;
      ctx.strokeRect(x, 12, 18, 9);
    }

    // Lane 0: 100bp / 1kb DNA Ladder
    const ladderY = [34, 48, 62, 78, 96, 114, 134, 156, 174];
    ladderY.forEach((y, i) => {
      const thick = i === 3 || i === 6 ? 5 : 3;
      ctx.fillStyle = i === 3 ? '#7dd3fc' : '#2dd4bf';
      ctx.fillRect(16, y, 18, thick);
    });

    // Sample lanes with distinct PCR amplicon bands
    const sampleBands: number[][][] = [
      [[54, 4], [122, 5]],
      [[84, 5], [148, 3]],
      [[54, 4], [84, 5], [122, 4]],
      [[102, 6]],
      [[54, 4], [122, 5]],
      [[70, 5], [144, 4]],
      [[34, 3], [58, 4], [80, 4], [108, 5], [138, 4], [168, 3]],
    ];
    sampleBands.forEach((bands, idx) => {
      const x = 16 + (idx + 1) * 29;
      bands.forEach(([y, h], bi) => {
        ctx.fillStyle = bi % 2 === 0 ? '#5eead4' : '#38bdf8';
        ctx.fillRect(x, y, 18, h);
        ctx.fillStyle = '#e0f2fe';
        ctx.fillRect(x + 2, y + 1, 14, Math.max(1, h - 2));
      });
    });
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function build(): Instrument3DAssembly {
  const root = new THREE.Group();
  root.name = 'generic_electrophoresis_system';
  const handles: Instrument3DPartHandle[] = [];

  // Shared materials (NO transmission, NO Bloom, lightweight PBR)
  const basePlateMat = new THREE.MeshStandardMaterial({
    color: 0xe2e8f0,
    roughness: 0.42,
    metalness: 0.1,
  });
  const whiteMat = new THREE.MeshStandardMaterial({
    color: 0xf8fafc,
    roughness: 0.34,
    metalness: 0.06,
  });
  const navyMat = new THREE.MeshStandardMaterial({
    color: 0x0f172a,
    roughness: 0.36,
    metalness: 0.2,
  });
  const slateMat = new THREE.MeshStandardMaterial({
    color: 0x334155,
    roughness: 0.45,
    metalness: 0.25,
  });
  const tealMat = new THREE.MeshStandardMaterial({
    color: 0x0d9488,
    roughness: 0.32,
    metalness: 0.18,
  });
  const metalMat = new THREE.MeshStandardMaterial({
    color: 0xcbd5e1,
    roughness: 0.24,
    metalness: 0.85,
  });
  const redMat = new THREE.MeshStandardMaterial({
    color: 0xdc2626,
    roughness: 0.34,
    metalness: 0.1,
  });
  const blackMat = new THREE.MeshStandardMaterial({
    color: 0x111827,
    roughness: 0.42,
    metalness: 0.15,
  });
  const acrylicMat = new THREE.MeshStandardMaterial({
    color: 0xbae6fd,
    roughness: 0.16,
    metalness: 0.04,
    transparent: true,
    opacity: 0.24,
    depthWrite: false,
  });
  const lidAcrylicMat = new THREE.MeshStandardMaterial({
    color: 0xe0f2fe,
    roughness: 0.14,
    metalness: 0.05,
    transparent: true,
    opacity: 0.3,
    depthWrite: false,
  });
  const bufferLiquidMat = new THREE.MeshStandardMaterial({
    color: 0x7dd3fc,
    roughness: 0.15,
    metalness: 0.0,
    transparent: true,
    opacity: 0.22,
    depthWrite: false,
  });
  const gelSlabMat = new THREE.MeshStandardMaterial({
    color: 0x38bdf8,
    roughness: 0.22,
    metalness: 0.02,
    transparent: true,
    opacity: 0.56,
    depthWrite: false,
  });
  const blueGlowMat = new THREE.MeshStandardMaterial({
    color: 0x0ea5e9,
    emissive: 0x0284c7,
    emissiveIntensity: 0.72,
    roughness: 0.28,
    metalness: 0.0,
  });

  // ── 1) Unified Base, Buffer Tank & Wire Electrodes (Fixed) ───────
  const baseGroup = new THREE.Group();
  baseGroup.name = 'el_tank_base';

  const platform = new THREE.Mesh(new THREE.BoxGeometry(0.98, 0.028, 0.52), basePlateMat);
  platform.position.set(0, 0.026, 0);
  baseGroup.add(platform);

  const platformTrim = new THREE.Mesh(new THREE.BoxGeometry(0.984, 0.008, 0.524), navyMat);
  platformTrim.position.set(0, 0.036, 0);
  baseGroup.add(platformTrim);

  // Rubber leveling feet
  const footGeo = new THREE.CylinderGeometry(0.022, 0.025, 0.012, 12);
  for (const fx of [-0.43, 0.43]) {
    for (const fz of [-0.21, 0.21]) {
      const foot = new THREE.Mesh(footGeo, blackMat);
      foot.position.set(fx, 0.006, fz);
      baseGroup.add(foot);
    }
  }

  // Left/Center Submarine Gel Tank (centered at x = -0.17, width 0.54, depth 0.38)
  const tankX = -0.17;
  const tankFloor = new THREE.Mesh(new THREE.BoxGeometry(0.54, 0.014, 0.38), slateMat);
  tankFloor.position.set(tankX, 0.095, 0);
  baseGroup.add(tankFloor);

  // Raised corner pillars creating a recessed slot for the mini transilluminator drawer underneath
  const pillarGeo = new THREE.BoxGeometry(0.04, 0.052, 0.38);
  const leftPillar = new THREE.Mesh(pillarGeo, navyMat);
  leftPillar.position.set(tankX - 0.25, 0.064, 0);
  const rightPillar = new THREE.Mesh(pillarGeo, navyMat);
  rightPillar.position.set(tankX + 0.25, 0.064, 0);
  baseGroup.add(leftPillar, rightPillar);

  // Tank perimeter clear acrylic walls
  const wallFBGeo = new THREE.BoxGeometry(0.54, 0.14, 0.012);
  const frontWall = new THREE.Mesh(wallFBGeo, acrylicMat);
  frontWall.position.set(tankX, 0.17, 0.184);
  const backWall = new THREE.Mesh(wallFBGeo, acrylicMat);
  backWall.position.set(tankX, 0.17, -0.184);
  const wallLRGeo = new THREE.BoxGeometry(0.012, 0.14, 0.356);
  const leftWall = new THREE.Mesh(wallLRGeo, acrylicMat);
  leftWall.position.set(tankX - 0.264, 0.17, 0);
  const rightWall = new THREE.Mesh(wallLRGeo, acrylicMat);
  rightWall.position.set(tankX + 0.264, 0.17, 0);
  baseGroup.add(frontWall, backWall, leftWall, rightWall);

  // Buffer reservoir raised platform walls inside tank
  const bridgeShelf = new THREE.Mesh(new THREE.BoxGeometry(0.50, 0.018, 0.24), whiteMat);
  bridgeShelf.position.set(tankX, 0.132, 0);
  baseGroup.add(bridgeShelf);

  // TAE/TBE translucent buffer level
  const bufferMesh = new THREE.Mesh(new THREE.BoxGeometry(0.51, 0.095, 0.35), bufferLiquidMat);
  bufferMesh.position.set(tankX, 0.15, 0);
  baseGroup.add(bufferMesh);

  // Dual Platinum Wire Electrodes & color-coded binding blocks (+ back anode red, - front cathode black)
  const wireGeo = new THREE.CylinderGeometry(0.0025, 0.0025, 0.46, 8);
  const anodeWire = new THREE.Mesh(wireGeo, metalMat);
  anodeWire.rotation.z = Math.PI / 2;
  anodeWire.position.set(tankX, 0.118, -0.148);
  const cathodeWire = new THREE.Mesh(wireGeo, metalMat);
  cathodeWire.rotation.z = Math.PI / 2;
  cathodeWire.position.set(tankX, 0.118, 0.148);
  baseGroup.add(anodeWire, cathodeWire);

  const postBlockRed = new THREE.Mesh(new THREE.BoxGeometry(0.042, 0.052, 0.042), redMat);
  postBlockRed.position.set(tankX + 0.245, 0.215, -0.15);
  const postBlockBlack = new THREE.Mesh(new THREE.BoxGeometry(0.042, 0.052, 0.042), blackMat);
  postBlockBlack.position.set(tankX + 0.245, 0.215, 0.15);
  const pinGeo = new THREE.CylinderGeometry(0.008, 0.008, 0.028, 10);
  const pinRed = new THREE.Mesh(pinGeo, metalMat);
  pinRed.position.set(tankX + 0.245, 0.252, -0.15);
  const pinBlack = new THREE.Mesh(pinGeo, metalMat);
  pinBlack.position.set(tankX + 0.245, 0.252, 0.15);
  baseGroup.add(postBlockRed, postBlockBlack, pinRed, pinBlack);

  registerInstrumentPart(root, baseGroup, partsMeta.el_tank_base, handles);

  // ── 2) Interlocked Clear Lid & Color-Coded Banana Leads (+Y, +Z) ─
  const lidGroup = new THREE.Group();
  lidGroup.name = 'el_lid_leads';

  const lidTop = new THREE.Mesh(new THREE.BoxGeometry(0.564, 0.012, 0.404), lidAcrylicMat);
  lidTop.position.set(tankX, 0.248, 0);
  lidGroup.add(lidTop);

  // Edge skirt rim on lid
  const skirtMat = new THREE.MeshStandardMaterial({
    color: 0x0f172a,
    roughness: 0.35,
    metalness: 0.2,
  });
  const rimFBGeo = new THREE.BoxGeometry(0.566, 0.018, 0.012);
  const rimF = new THREE.Mesh(rimFBGeo, skirtMat);
  rimF.position.set(tankX, 0.24, 0.198);
  const rimB = new THREE.Mesh(rimFBGeo, skirtMat);
  rimB.position.set(tankX, 0.24, -0.198);
  lidGroup.add(rimF, rimB);

  // Center lid lift ridge handle
  const lidHandle = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.018, 0.028), tealMat);
  lidHandle.position.set(tankX - 0.05, 0.264, 0);
  lidGroup.add(lidHandle);

  // Shrouded red (+) and black (−) banana plugs on the lid
  const plugGeo = new THREE.CylinderGeometry(0.016, 0.018, 0.044, 12);
  const plugRed = new THREE.Mesh(plugGeo, redMat);
  plugRed.position.set(tankX + 0.245, 0.274, -0.15);
  const plugBlack = new THREE.Mesh(plugGeo, blackMat);
  plugBlack.position.set(tankX + 0.245, 0.274, 0.15);
  lidGroup.add(plugRed, plugBlack);

  // Color-coded banana leads routed cleanly into the power supply front sockets
  const redCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(tankX + 0.245, 0.292, -0.15),
    new THREE.Vector3(0.14, 0.33, -0.12),
    new THREE.Vector3(0.18, 0.26, 0.19),
    new THREE.Vector3(0.285, 0.125, 0.228),
  ]);
  const blackCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(tankX + 0.245, 0.292, 0.15),
    new THREE.Vector3(0.13, 0.30, 0.19),
    new THREE.Vector3(0.22, 0.21, 0.235),
    new THREE.Vector3(0.355, 0.125, 0.228),
  ]);
  const redLead = new THREE.Mesh(new THREE.TubeGeometry(redCurve, 24, 0.008, 8, false), redMat);
  const blackLead = new THREE.Mesh(new THREE.TubeGeometry(blackCurve, 24, 0.008, 8, false), blackMat);
  lidGroup.add(redLead, blackLead);

  // Subtle +/- polarity markers on top of the lid
  const plusBarH = new THREE.Mesh(new THREE.BoxGeometry(0.036, 0.004, 0.009), redMat);
  plusBarH.position.set(tankX + 0.185, 0.256, -0.15);
  const plusBarV = new THREE.Mesh(new THREE.BoxGeometry(0.009, 0.004, 0.036), redMat);
  plusBarV.position.set(tankX + 0.185, 0.256, -0.15);
  const minusBar = new THREE.Mesh(new THREE.BoxGeometry(0.036, 0.004, 0.009), blackMat);
  minusBar.position.set(tankX + 0.185, 0.256, 0.15);
  lidGroup.add(plusBarH, plusBarV, minusBar);

  registerInstrumentPart(root, lidGroup, partsMeta.el_lid_leads, handles);

  // ── 3) UV-Transparent Gel Tray & Sample Comb (-X, +Z) ────────────
  const trayGroup = new THREE.Group();
  trayGroup.name = 'el_tray_comb';

  const trayFloor = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.008, 0.23), acrylicMat);
  trayFloor.position.set(tankX, 0.147, 0);
  trayGroup.add(trayFloor);

  const trayRailGeo = new THREE.BoxGeometry(0.01, 0.028, 0.23);
  const railL = new THREE.Mesh(trayRailGeo, lidAcrylicMat);
  railL.position.set(tankX - 0.175, 0.16, 0);
  const railR = new THREE.Mesh(trayRailGeo, lidAcrylicMat);
  railR.position.set(tankX + 0.175, 0.16, 0);
  trayGroup.add(railL, railR);

  // Casting tape / colored handle strips at tray ends
  const stripGeo = new THREE.BoxGeometry(0.36, 0.01, 0.012);
  const stripF = new THREE.Mesh(stripGeo, tealMat);
  stripF.position.set(tankX, 0.152, 0.114);
  const stripB = new THREE.Mesh(stripGeo, redMat);
  stripB.position.set(tankX, 0.152, -0.114);
  trayGroup.add(stripF, stripB);

  // 10-tooth sample well comb resting in back slot
  const combBar = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.024, 0.014), navyMat);
  combBar.position.set(tankX, 0.205, -0.072);
  trayGroup.add(combBar);
  const toothGeo = new THREE.BoxGeometry(0.02, 0.036, 0.006);
  for (let i = 0; i < 8; i++) {
    const tooth = new THREE.Mesh(toothGeo, whiteMat);
    tooth.position.set(tankX - 0.126 + i * 0.036, 0.177, -0.072);
    trayGroup.add(tooth);
  }

  registerInstrumentPart(root, trayGroup, partsMeta.el_tray_comb, handles);

  // ── 4) Agarose Gel Slab & DNA Ladder/Bands (-X, +Y) ──────────────
  const gelGroup = new THREE.Group();
  gelGroup.name = 'el_agarose_gel';

  const gelSlab = new THREE.Mesh(new THREE.BoxGeometry(0.33, 0.022, 0.205), gelSlabMat);
  gelSlab.position.set(tankX, 0.163, 0);
  gelGroup.add(gelSlab);

  const bandPlane = new THREE.Mesh(
    new THREE.PlaneGeometry(0.31, 0.188),
    new THREE.MeshBasicMaterial({ map: createAgaroseGelBandsTexture(), transparent: true, opacity: 0.92 })
  );
  bandPlane.rotation.x = -Math.PI / 2;
  bandPlane.position.set(tankX, 0.1755, 0);
  gelGroup.add(bandPlane);

  registerInstrumentPart(root, gelGroup, partsMeta.el_agarose_gel, handles);

  // ── 5) Digital Electrophoresis Power Supply (+X, +Z) ─────────────
  const psGroup = new THREE.Group();
  psGroup.name = 'el_power_supply';

  const psX = 0.32;
  const psBody = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.255, 0.34), whiteMat);
  psBody.position.set(psX, 0.168, 0.01);
  psGroup.add(psBody);

  const psCap = new THREE.Mesh(new THREE.BoxGeometry(0.286, 0.028, 0.346), navyMat);
  psCap.position.set(psX, 0.295, 0.01);
  psGroup.add(psCap);

  const psAccent = new THREE.Mesh(new THREE.BoxGeometry(0.286, 0.012, 0.014), tealMat);
  psAccent.position.set(psX, 0.284, 0.178);
  psGroup.add(psAccent);

  // Angled upper front display panel
  const psBezel = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.115, 0.022), navyMat);
  psBezel.position.set(psX, 0.215, 0.182);
  psBezel.rotation.x = -0.14;
  const psLcd = new THREE.Mesh(
    new THREE.PlaneGeometry(0.216, 0.094),
    new THREE.MeshBasicMaterial({ map: createPowerSupplyScreenTexture() })
  );
  psLcd.position.set(psX, 0.216, 0.1945);
  psLcd.rotation.x = -0.14;
  psGroup.add(psBezel, psLcd);

  // Front control keypad buttons
  for (let b = 0; b < 4; b++) {
    const btn = new THREE.Mesh(
      new THREE.BoxGeometry(0.036, 0.018, 0.014),
      b === 3 ? tealMat : slateMat
    );
    btn.position.set(psX - 0.072 + b * 0.048, 0.14, 0.184);
    psGroup.add(btn);
  }

  // Shrouded red (+) & black (−) banana output jacks
  const jackGeo = new THREE.CylinderGeometry(0.016, 0.016, 0.026, 12);
  const jackRed = new THREE.Mesh(jackGeo, redMat);
  jackRed.rotation.x = Math.PI / 2;
  jackRed.position.set(psX - 0.035, 0.098, 0.186);
  const jackBlack = new THREE.Mesh(jackGeo, blackMat);
  jackBlack.rotation.x = Math.PI / 2;
  jackBlack.position.set(psX + 0.035, 0.098, 0.186);
  const jackHoleGeo = new THREE.CylinderGeometry(0.007, 0.007, 0.03, 10);
  const holeRed = new THREE.Mesh(jackHoleGeo, metalMat);
  holeRed.rotation.x = Math.PI / 2;
  holeRed.position.set(psX - 0.035, 0.098, 0.188);
  const holeBlack = new THREE.Mesh(jackHoleGeo, metalMat);
  holeBlack.rotation.x = Math.PI / 2;
  holeBlack.position.set(psX + 0.035, 0.098, 0.188);
  psGroup.add(jackRed, jackBlack, holeRed, holeBlack);

  // Side cooling vent louvers
  for (let v = 0; v < 5; v++) {
    const louver = new THREE.Mesh(new THREE.BoxGeometry(0.008, 0.012, 0.18), slateMat);
    louver.position.set(psX + 0.142, 0.11 + v * 0.028, -0.02);
    psGroup.add(louver);
  }

  registerInstrumentPart(root, psGroup, partsMeta.el_power_supply, handles);

  // ── 6) Mini Blue-LED Transilluminator Drawer (+Z under tank) ─────
  const tiGroup = new THREE.Group();
  tiGroup.name = 'el_transilluminator';

  const drawerBody = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.042, 0.36), slateMat);
  drawerBody.position.set(tankX, 0.064, 0.01);
  tiGroup.add(drawerBody);

  const ledPanel = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.005, 0.24), blueGlowMat);
  ledPanel.position.set(tankX, 0.084, 0);
  tiGroup.add(ledPanel);

  // Front handle lip
  const drawerFront = new THREE.Mesh(new THREE.BoxGeometry(0.456, 0.046, 0.018), navyMat);
  drawerFront.position.set(tankX, 0.064, 0.19);
  const drawerHandle = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.012, 0.018), tealMat);
  drawerHandle.position.set(tankX, 0.064, 0.204);
  tiGroup.add(drawerFront, drawerHandle);

  registerInstrumentPart(root, tiGroup, partsMeta.el_transilluminator, handles);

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
