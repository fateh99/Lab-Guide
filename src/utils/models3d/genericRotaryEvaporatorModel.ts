import * as THREE from 'three';
import type {
  Instrument3DAssembly,
  Instrument3DCameraPreset,
  Instrument3DPartHandle,
  Instrument3DPartMetadata,
} from '../../types/instrument3DModel';
import { countObjectTriangles, registerInstrumentPart } from '../instrument3DGlbLoader';

export const partsMeta: Record<string, Instrument3DPartMetadata> = {
  rot_lift_tower: {
    id: 'rot_lift_tower',
    nameAr: 'القاعدة الرئيسية وعمود الرفع الآلي',
    nameEn: 'Lift Tower Base & Motorized Column',
    roleAr:
      'يوفر قاعدة ثابتة مضادة للاهتزاز مع عمود رفع آلي يغمر أو يرفع دورق التبخير بنعومة من داخل الحمام المائي تلقائياً عند انقطاع الكهرباء.',
    roleEn:
      'Heavy stability base and motorized vertical lift column smoothly raising or lowering the rotating flask out of the heating bath.',
    specsAr: 'عمود رفع آلي • أمان رفع تلقائي • قاعدة صلبة',
    specsEn: 'Motorized Lift • Safety Auto-Lift • Heavy Base',
    accentHex: '#1E293B',
    explodeOffset: [0, 0, 0],
  },
  rot_water_bath: {
    id: 'rot_water_bath',
    nameAr: 'الحمام المائي الحراري الرقمي',
    nameEn: 'Digital Heated Water / Oil Bath',
    roleAr:
      'يسخّن السائل المحيط بدورق التبخير بدقة حتى 95 °C (أو 180 °C بالزيت) لتسريع تبخير المذيب تحت الضغط المخفض.',
    roleEn:
      'Precision stainless heating bath warming the partially submerged evaporation flask under vacuum for gentle solvent distillation.',
    specsAr: 'نطاق 20–95/180 °C • وعاء فولاذي • تحكم رقمي PID',
    specsEn: '20–95/180 °C • Stainless Bowl • Digital PID Bath',
    accentHex: '#F59E0B',
    explodeOffset: [-0.34, 0.06, 0.36],
  },
  rot_evap_flask: {
    id: 'rot_evap_flask',
    nameAr: 'دورق التبخير الكروي وأنبوب البخار ومشبك الإحكام',
    nameEn: 'Rotating Evaporation Flask, Vapor Duct & Clamp',
    roleAr:
      'يدور باستمرار لتكوين طبقة رقيقة واسعة المساحة من المحلول داخل الدورق، ما يضاعف سرعة التبخير ويمنع الفوران المفاجئ (Bumping).',
    roleEn:
      'Continuously rotates the solution into a thin surface film multiplying evaporation rate while suppressing bumping under vacuum.',
    specsAr: 'دورق 1000 mL • وصلة SJ 29/32 • مشبك إحكام',
    specsEn: '1000 mL Pear/Round Flask • Vapor Duct • Quick Clamp',
    accentHex: '#D97706',
    explodeOffset: [-0.38, 0.30, 0.14],
  },
  rot_drive_head: {
    id: 'rot_drive_head',
    nameAr: 'رأس محرك التدوير المائل ولوحة السرعة (RPM)',
    nameEn: 'Rotary Drive Head & Speed Display',
    roleAr:
      'يدير أنبوب البخار بسرعة قابلة للضبط (20–280 rpm) عبر محرك عديم الفحمات مع شاشة أمامية واضحة للسرعة وحرارة الحمام.',
    roleEn:
      'Brushless variable-speed motor spins the inclined vapor duct (20–280 rpm) with an integrated digital RPM and bath readout.',
    specsAr: 'سرعة 20–280 rpm • محرك هادئ • شاشة RPM مدمجة',
    specsEn: '20–280 rpm Brushless • Sealed Drive • RPM Display',
    accentHex: '#0D9488',
    explodeOffset: [0, 0.42, 0.0],
  },
  rot_glass_condenser: {
    id: 'rot_glass_condenser',
    nameAr: 'المكثف الحلزوني الزجاجي ومنافذ التبريد والتفريغ',
    nameEn: 'Coil Glass Condenser & Vacuum Port',
    roleAr:
      'يكثّف أبخرة المذيب الصاعدة فوق سطح ملف زجاجي مبرّد بالماء ويعيد توجيهها سائلاً نحو دورق الاستقبال عبر منفذ التفريغ العلوي.',
    roleEn:
      'Borosilicate cooling coil condenses vaporized solvent efficiently down into the receiver flask while maintaining vacuum through the top port.',
    specsAr: 'مكثف بوروسيليكات حلزوني • منفذ تفريغ • منافذ ماء تبريد',
    specsEn: 'Helical Coil Condenser • Vacuum Port • Coolant Barbs',
    accentHex: '#38BDF8',
    explodeOffset: [0.34, 0.36, 0.04],
  },
  rot_receiving_flask: {
    id: 'rot_receiving_flask',
    nameAr: 'دورق الاستقبال الكروي ومشبك التثبيت (Keck)',
    nameEn: 'Receiving Flask & Keck Clip',
    roleAr:
      'يجمع المذيب النقي المتكثّف بعد فصله عن العينة المركّزة، مثبّتاً بمفصل كروي محكم ومشبك Keck كهرماني مقاوم للمذيبات.',
    roleEn:
      'Collects recovered pure distillate at the bottom of the condenser secured by a color-coded solvent-resistant Keck ball clamp.',
    specsAr: 'دورق استقبال 1000 mL • مشبك Keck كهرماني • وصلة كروية',
    specsEn: '1000 mL Receiver • Amber Keck Clip • Ball Joint',
    accentHex: '#0284C7',
    explodeOffset: [0.36, 0.08, 0.42],
  },
};

export const cameraPreset: Instrument3DCameraPreset = {
  viewDirection: [1.55, 0.96, 3.12],
  fovDeg: 36,
  targetHeightFill: 0.66,
  usableHeightMarginFactor: 0.94,
  targetWidthFill: 0.88,
};

function createRotovapScreenTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 160;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#07131e';
    ctx.fillRect(0, 0, 256, 160);
    ctx.strokeStyle = '#14b8a6';
    ctx.lineWidth = 4;
    ctx.strokeRect(5, 5, 246, 150);
    ctx.fillStyle = '#94a3b8';
    ctx.font = 'bold 16px ui-monospace, monospace';
    ctx.fillText('ROTARY EVAP', 20, 32);
    ctx.fillStyle = '#38bdf8';
    ctx.font = 'bold 42px ui-monospace, monospace';
    ctx.fillText('140 RPM', 20, 88);
    ctx.fillStyle = '#fbbf24';
    ctx.font = 'bold 26px ui-monospace, monospace';
    ctx.fillText('BATH 50°C', 20, 134);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  return tex;
}

export function build(): Instrument3DAssembly {
  const root = new THREE.Group();
  root.name = 'generic_rotary_evaporator_procedural';
  const handles: Instrument3DPartHandle[] = [];

  const bodyMat = new THREE.MeshStandardMaterial({ color: 0xe6edf4, roughness: 0.34, metalness: 0.14 });
  const navyMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.44, metalness: 0.3 });
  const slateMat = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.46, metalness: 0.36 });
  const steelMat = new THREE.MeshStandardMaterial({ color: 0xd4dde8, roughness: 0.18, metalness: 0.9 });
  const tealMat = new THREE.MeshStandardMaterial({ color: 0x0d9488, roughness: 0.3, metalness: 0.24 });
  const amberMat = new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.3, metalness: 0.22 });
  const rubberMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.92 });
  const glassMat = new THREE.MeshStandardMaterial({
    color: 0xdbeafe,
    transparent: true,
    opacity: 0.34,
    roughness: 0.08,
    depthWrite: false,
    side: THREE.DoubleSide,
  });
  const amberLiqMat = new THREE.MeshStandardMaterial({
    color: 0xf59e0b,
    transparent: true,
    opacity: 0.44,
    roughness: 0.12,
    depthWrite: false,
  });

  const footH = 0.04;

  // 1. LIFT TOWER BASE & MOTORIZED COLUMN (FIXED)
  const tower = new THREE.Group();
  [
    [-0.58, -0.26],
    [0.58, -0.26],
    [-0.58, 0.26],
    [0.58, 0.26],
  ].forEach(([fx, fz]) => {
    const f = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.058, footH, 12), rubberMat);
    f.position.set(fx, footH / 2, fz);
    tower.add(f);
  });

  const baseSlab = new THREE.Mesh(new THREE.BoxGeometry(1.42, 0.09, 0.68), navyMat);
  baseSlab.position.set(0, footH + 0.045, 0);
  const col = new THREE.Mesh(new THREE.BoxGeometry(0.18, 1.06, 0.18), bodyMat);
  col.position.set(0.04, footH + 0.62, -0.18);
  const colRail = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.98, 0.04), steelMat);
  colRail.position.set(0.04, footH + 0.62, -0.075);
  const colCap = new THREE.Mesh(new THREE.BoxGeometry(0.20, 0.04, 0.20), tealMat);
  colCap.position.set(0.04, footH + 1.15, -0.18);

  tower.add(baseSlab, col, colRail, colCap);
  registerInstrumentPart(root, tower, partsMeta.rot_lift_tower, handles);

  // 2. DIGITAL HEATED WATER / OIL BATH (-X, +Z)
  const bathGroup = new THREE.Group();
  const bx = -0.44;
  const bz = 0.02;
  const bathOuter = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.25, 0.28, 24), bodyMat);
  bathOuter.position.set(bx, footH + 0.23, bz);
  const bathRim = new THREE.Mesh(new THREE.TorusGeometry(0.235, 0.018, 8, 26), navyMat);
  bathRim.rotation.x = Math.PI / 2;
  bathRim.position.set(bx, footH + 0.37, bz);
  const bathWater = new THREE.Mesh(new THREE.CylinderGeometry(0.215, 0.215, 0.06, 22), amberLiqMat);
  bathWater.position.set(bx, footH + 0.33, bz);
  const bathPanel = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.10, 0.04), navyMat);
  bathPanel.position.set(bx, footH + 0.19, bz + 0.24);
  const bathBtn = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.04, 0.02), tealMat);
  bathBtn.position.set(bx + 0.06, footH + 0.19, bz + 0.265);
  bathGroup.add(bathOuter, bathRim, bathWater, bathPanel, bathBtn);
  registerInstrumentPart(root, bathGroup, partsMeta.rot_water_bath, handles);

  // 3. ROTATING EVAPORATION FLASK, VAPOR DUCT & CLAMP (-X, +Y)
  const evapGroup = new THREE.Group();
  const flaskPivot = new THREE.Group();
  flaskPivot.position.set(-0.22, footH + 0.72, 0.02);
  flaskPivot.rotation.z = -0.62;
  const duct = new THREE.Mesh(new THREE.CylinderGeometry(0.042, 0.042, 0.24, 14), glassMat);
  duct.position.set(0, -0.10, 0);
  const clamp = new THREE.Mesh(new THREE.CylinderGeometry(0.056, 0.056, 0.048, 14), amberMat);
  clamp.position.set(0, -0.20, 0);
  const evapBulb = new THREE.Mesh(new THREE.SphereGeometry(0.165, 20, 16), glassMat);
  evapBulb.position.set(0, -0.36, 0);
  const evapSample = new THREE.Mesh(
    new THREE.SphereGeometry(0.15, 18, 12, 0, Math.PI * 2, Math.PI * 0.55, Math.PI * 0.45),
    amberLiqMat
  );
  evapSample.position.set(0, -0.36, 0);
  flaskPivot.add(duct, clamp, evapBulb, evapSample);
  evapGroup.add(flaskPivot);
  registerInstrumentPart(root, evapGroup, partsMeta.rot_evap_flask, handles);

  // 4. ROTARY DRIVE HEAD & RPM DISPLAY (+Y)
  const driveGroup = new THREE.Group();
  const armBridge = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.14, 0.24), slateMat);
  armBridge.position.set(0.04, footH + 0.76, -0.06);
  const motorBody = new THREE.Mesh(new THREE.CylinderGeometry(0.115, 0.12, 0.34, 20), bodyMat);
  motorBody.rotation.z = -0.62;
  motorBody.position.set(0.02, footH + 0.80, 0.02);
  const motorAccent = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 0.04, 20), tealMat);
  motorAccent.rotation.z = -0.62;
  motorAccent.position.set(-0.08, footH + 0.72, 0.02);
  const scr = new THREE.Mesh(
    new THREE.PlaneGeometry(0.20, 0.125),
    new THREE.MeshBasicMaterial({ map: createRotovapScreenTexture() })
  );
  scr.position.set(0.02, footH + 0.82, 0.145);
  driveGroup.add(armBridge, motorBody, motorAccent, scr);
  registerInstrumentPart(root, driveGroup, partsMeta.rot_drive_head, handles);

  // 5. HELICAL COIL GLASS CONDENSER & VACUUM PORT (+X, +Y) — lightweight low-poly helix
  const condGroup = new THREE.Group();
  const cPivot = new THREE.Group();
  cPivot.position.set(0.32, footH + 0.96, 0.02);
  cPivot.rotation.z = 0.22;
  const jacket = new THREE.Mesh(new THREE.CylinderGeometry(0.105, 0.105, 0.56, 18, 1, true), glassMat);
  const topVac = new THREE.Mesh(new THREE.CylinderGeometry(0.026, 0.03, 0.12, 10), tealMat);
  topVac.position.set(0, 0.34, 0);

  // Clean lightweight cooling coil inside jacket
  const coilPts: THREE.Vector3[] = [];
  for (let i = 0; i <= 36; i++) {
    const t = i / 36;
    const ang = t * Math.PI * 10;
    coilPts.push(new THREE.Vector3(Math.cos(ang) * 0.056, -0.22 + t * 0.44, Math.sin(ang) * 0.056));
  }
  const coil = new THREE.Mesh(
    new THREE.TubeGeometry(new THREE.CatmullRomCurve3(coilPts), 42, 0.011, 6, false),
    steelMat
  );
  const capBot = new THREE.Mesh(new THREE.CylinderGeometry(0.068, 0.048, 0.08, 14), slateMat);
  capBot.position.set(0, -0.30, 0);
  cPivot.add(jacket, topVac, coil, capBot);
  condGroup.add(cPivot);
  registerInstrumentPart(root, condGroup, partsMeta.rot_glass_condenser, handles);

  // 6. RECEIVING FLASK & AMBER KECK CLIP (+X, +Z)
  const recGroup = new THREE.Group();
  const keckClip = new THREE.Mesh(new THREE.TorusGeometry(0.052, 0.012, 8, 16), amberMat);
  keckClip.rotation.x = Math.PI / 2;
  keckClip.position.set(0.41, footH + 0.62, 0.02);
  const recBulb = new THREE.Mesh(new THREE.SphereGeometry(0.175, 20, 16), glassMat);
  recBulb.position.set(0.43, footH + 0.44, 0.02);
  const recLiq = new THREE.Mesh(
    new THREE.SphereGeometry(0.158, 18, 12, 0, Math.PI * 2, Math.PI * 0.6, Math.PI * 0.4),
    new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.42,
      roughness: 0.1,
      depthWrite: false,
    })
  );
  recLiq.position.set(0.43, footH + 0.44, 0.02);
  const recRing = new THREE.Mesh(new THREE.TorusGeometry(0.12, 0.016, 8, 18), rubberMat);
  recRing.rotation.x = Math.PI / 2;
  recRing.position.set(0.43, footH + 0.11, 0.02);
  recGroup.add(keckClip, recBulb, recLiq, recRing);
  registerInstrumentPart(root, recGroup, partsMeta.rot_receiving_flask, handles);

  root.updateMatrixWorld(true);
  const boundingBox = new THREE.Box3().setFromObject(root);
  const triangleCount = countObjectTriangles(root);

  return { root, parts: handles, source: 'procedural', triangleCount, boundingBox };
}
