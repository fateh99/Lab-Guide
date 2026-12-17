// Photorealistic Procedural 3D Assemblies for Stability Testing Suite (CH-ROOM-07):
// 1. ICH Q1A(R2) Multi-Zone Climatic Stability Chamber (CH-STB-01) - generic_ich_climatic_chamber
// 2. ICH Q1B Photostability Test Chamber UV-A & Visible (CH-STB-02) - generic_photostability_chamber
// 3. Freeze-Thaw & Thermal Excursion Stability Chamber (CH-STB-03) - generic_thermal_cycling_chamber
import * as THREE from 'three';

export interface Stability3DAssembly {
  group: THREE.Group;
  ledMaterials: THREE.MeshStandardMaterial[];
  interactiveMeshes: { mesh: THREE.Object3D; nameEn: string; nameAr: string; componentId?: string }[];
  rotatingPart?: THREE.Object3D;
}

function createStabilityScreenTexture(
  title: string,
  primaryVal: string,
  primaryUnit: string,
  secondaryLine1: string,
  secondaryLine2: string,
  statusBadge: string,
  accentHex: string
): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 340;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createLinearGradient(0, 0, 0, 340);
    grad.addColorStop(0, '#040b18');
    grad.addColorStop(1, '#0f172a');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 512, 340);

    ctx.strokeStyle = 'rgba(236, 72, 153, 0.08)';
    ctx.lineWidth = 1;
    for (let y = 48; y < 340; y += 36) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(512, y);
      ctx.stroke();
    }

    ctx.fillStyle = '#1e1b4b';
    ctx.fillRect(0, 0, 512, 46);
    ctx.fillStyle = accentHex;
    ctx.fillRect(0, 44, 512, 3);

    ctx.fillStyle = '#f8fafc';
    ctx.font = 'bold 19px monospace';
    ctx.fillText(title, 18, 30);

    ctx.fillStyle = 'rgba(16, 185, 129, 0.22)';
    ctx.fillRect(346, 10, 148, 26);
    ctx.strokeStyle = '#10b981';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(346, 10, 148, 26);
    ctx.fillStyle = '#34d399';
    ctx.font = 'bold 14px monospace';
    ctx.fillText(statusBadge, 356, 28);

    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 58px monospace';
    ctx.fillText(primaryVal, 22, 128);

    ctx.fillStyle = accentHex;
    ctx.font = 'bold 28px monospace';
    ctx.fillText(primaryUnit, 305, 126);

    ctx.strokeStyle = 'rgba(148, 163, 184, 0.25)';
    ctx.beginPath();
    ctx.moveTo(20, 160);
    ctx.lineTo(492, 160);
    ctx.stroke();

    ctx.fillStyle = '#cbd5e1';
    ctx.font = 'bold 19px monospace';
    ctx.fillText(secondaryLine1, 22, 198);

    ctx.fillStyle = '#94a3b8';
    ctx.font = '18px monospace';
    ctx.fillText(secondaryLine2, 22, 234);

    ctx.fillStyle = '#071326';
    ctx.fillRect(0, 272, 512, 68);
    const keys = ['PROGRAM', 'TREND', 'LOG 21CFR', 'ALARM', 'DEFROST'];
    keys.forEach((k, idx) => {
      const kx = 14 + idx * 98;
      ctx.fillStyle = idx === 2 ? accentHex : '#1e293b';
      ctx.fillRect(kx, 286, 90, 38);
      ctx.fillStyle = idx === 2 ? '#040b18' : '#e2e8f0';
      ctx.font = 'bold 14px monospace';
      ctx.fillText(k, kx + 8, 310);
    });
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  return tex;
}

// -----------------------------------------------------------------------------
// 1. ICH Q1A(R2) CLIMATIC STABILITY CHAMBER (CH-STB-01)
// -----------------------------------------------------------------------------
export function buildRealisticIchClimaticChamber(accentColor: string): Stability3DAssembly {
  const group = new THREE.Group();
  const ledMaterials: THREE.MeshStandardMaterial[] = [];
  const interactiveMeshes: { mesh: THREE.Object3D; nameEn: string; nameAr: string; componentId?: string }[] = [];

  const jacketMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.24, metalness: 0.16 });
  const darkSlateMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.34, metalness: 0.38 });
  const steel316Mat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.15, metalness: 0.92 });
  const pinkMat = new THREE.MeshStandardMaterial({ color: 0xec4899, roughness: 0.26, metalness: 0.25 });
  const cyanMat = new THREE.MeshStandardMaterial({ color: 0x0284c7, roughness: 0.26, metalness: 0.25 });
  const ptfeMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.42, metalness: 0.02 });
  const copperMat = new THREE.MeshStandardMaterial({ color: 0xb45309, roughness: 0.24, metalness: 0.85 });
  const glassDoorMat = new THREE.MeshPhysicalMaterial({
    color: 0xe0f2fe,
    transparent: true,
    opacity: 0.28,
    roughness: 0.05,
    ior: 1.5,
    depthWrite: false,
  });

  // -------------------------------------------------------------------------
  // A. SEAMLESS 316L INNER CHAMBER & INSULATED CABINET (stb_ich_316l_inner_liner)
  // -------------------------------------------------------------------------
  const cabinetGroup = new THREE.Group();
  group.add(cabinetGroup);

  // Heavy leveling casters / plinth
  const baseSkirt = new THREE.Mesh(new THREE.BoxGeometry(1.42, 0.14, 1.14), darkSlateMat);
  baseSkirt.position.set(0, 0.07, 0);
  baseSkirt.castShadow = true;
  cabinetGroup.add(baseSkirt);

  // Rear, left, right, top insulated outer walls + 316L inner walls leaving front cavity open
  const backPanel = new THREE.Mesh(new THREE.BoxGeometry(1.42, 1.56, 0.12), jacketMat);
  backPanel.position.set(0, 0.92, -0.51);
  backPanel.castShadow = true;
  cabinetGroup.add(backPanel);

  const leftSide = new THREE.Mesh(new THREE.BoxGeometry(0.11, 1.56, 1.02), jacketMat);
  leftSide.position.set(-0.655, 0.92, 0.0);
  leftSide.castShadow = true;
  cabinetGroup.add(leftSide);

  const rightSide = new THREE.Mesh(new THREE.BoxGeometry(0.11, 1.56, 1.02), jacketMat);
  rightSide.position.set(0.655, 0.92, 0.0);
  rightSide.castShadow = true;
  cabinetGroup.add(rightSide);

  const topCrown = new THREE.Mesh(new THREE.BoxGeometry(1.42, 0.22, 1.14), jacketMat);
  topCrown.position.set(0, 1.81, 0.0);
  topCrown.castShadow = true;
  cabinetGroup.add(topCrown);

  // Inner brushed 316L cavity liner + perforated sample shelves with pharma blister packs & amber bottles
  const innerFloor = new THREE.Mesh(new THREE.BoxGeometry(1.20, 0.03, 0.96), steel316Mat);
  innerFloor.position.set(0, 0.155, 0.02);
  cabinetGroup.add(innerFloor);

  [0.50, 0.86, 1.22].forEach((sy, sIdx) => {
    const shelf = new THREE.Mesh(new THREE.BoxGeometry(1.14, 0.025, 0.86), steel316Mat);
    shelf.position.set(0, sy, 0.02);
    cabinetGroup.add(shelf);

    // Pharmaceutical stability cartons & amber HDPE bottles arranged evenly (< 70% area)
    for (let cx = -0.38; cx <= 0.38; cx += 0.25) {
      if (sIdx === 1) {
        const bottle = new THREE.Mesh(
          new THREE.CylinderGeometry(0.055, 0.055, 0.16, 14),
          new THREE.MeshStandardMaterial({ color: 0x92400e, roughness: 0.22 })
        );
        bottle.position.set(cx, sy + 0.095, 0.10);
        cabinetGroup.add(bottle);
        const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.034, 0.034, 0.035, 12), ptfeMat);
        cap.position.set(cx, sy + 0.19, 0.10);
        cabinetGroup.add(cap);
      } else {
        const carton = new THREE.Mesh(
          new THREE.BoxGeometry(0.18, 0.09, 0.22),
          new THREE.MeshStandardMaterial({ color: sIdx === 0 ? 0xf8fafc : 0xe0f2fe, roughness: 0.4 })
        );
        carton.position.set(cx, sy + 0.06, 0.08);
        cabinetGroup.add(carton);
        const stripe = new THREE.Mesh(new THREE.BoxGeometry(0.182, 0.02, 0.222), pinkMat);
        stripe.position.set(cx, sy + 0.08, 0.08);
        cabinetGroup.add(stripe);
      }
    }
  });

  interactiveMeshes.push({
    mesh: cabinetGroup,
    nameEn: 'Seamless AISI 316L Inner Chamber, Perforated Shelves & Samples',
    nameAr: 'الحجرة الداخلية من فولاذ 316L والأرفف المثقبة وعينات الثبات',
    componentId: 'stb_ich_316l_inner_liner',
  });

  // -------------------------------------------------------------------------
  // B. HORIZONTAL LAMINAR AIRFLOW PLENUM & ECM FANS (stb_ich_laminar_plenum_fan)
  // -------------------------------------------------------------------------
  const plenumGroup = new THREE.Group();
  plenumGroup.position.set(0, 0.92, -0.41);
  group.add(plenumGroup);

  const baffleWall = new THREE.Mesh(new THREE.BoxGeometry(1.16, 1.44, 0.03), steel316Mat);
  plenumGroup.add(baffleWall);

  // Horizontal laminar louver air slots across height
  const slotMat = new THREE.MeshBasicMaterial({ color: 0x0f172a });
  for (let ly = -0.58; ly <= 0.58; ly += 0.16) {
    const slot = new THREE.Mesh(new THREE.BoxGeometry(0.96, 0.025, 0.036), slotMat);
    slot.position.set(0, ly, 0);
    plenumGroup.add(slot);
  }

  // Visible upper ECM circulation blower wheel (rotatingPart!)
  const fanGroup = new THREE.Group();
  fanGroup.position.set(0, 0.52, 0.03);
  const fanRing = new THREE.Mesh(new THREE.TorusGeometry(0.14, 0.014, 8, 16), cyanMat);
  fanGroup.add(fanRing);
  const fanRotor = new THREE.Group();
  for (let b = 0; b < 6; b++) {
    const blade = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.035, 0.012), steel316Mat);
    blade.rotation.z = (b * Math.PI) / 3;
    fanRotor.add(blade);
  }
  fanGroup.add(fanRotor);
  plenumGroup.add(fanGroup);

  interactiveMeshes.push({
    mesh: plenumGroup,
    nameEn: 'Horizontal Laminar Cross-Flow Air Plenum & ECM Fan Bank',
    nameAr: 'مجرى الهواء الصفحي الأفقي ومراوح التدوير ECM',
    componentId: 'stb_ich_laminar_plenum_fan',
  });

  // -------------------------------------------------------------------------
  // C. DEIONIZED ULTRASONIC / STEAM HUMIDIFIER (stb_ich_ultrasonic_steam_humidifier)
  // -------------------------------------------------------------------------
  const humidGroup = new THREE.Group();
  humidGroup.position.set(0.86, 0, -0.10);
  group.add(humidGroup);

  const humidBox = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.56, 0.44), jacketMat);
  humidBox.position.set(0, 0.28, 0);
  humidBox.castShadow = true;
  humidGroup.add(humidBox);

  // Translucent Deionized Water feed tank on top of humidifier
  const waterTank = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 0.34, 12), glassDoorMat);
  waterTank.position.set(0, 0.73, 0);
  humidGroup.add(waterTank);
  const diWater = new THREE.Mesh(
    new THREE.CylinderGeometry(0.108, 0.108, 0.24, 16),
    new THREE.MeshStandardMaterial({ color: 0x38bdf8, roughness: 0.15 })
  );
  diWater.position.set(0, 0.68, 0);
  humidGroup.add(diWater);

  // PTFE vapor injection pipe into right side of climatic chamber
  const vaporPipeCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, 0.50, 0.10),
    new THREE.Vector3(-0.08, 0.60, 0.10),
    new THREE.Vector3(-0.26, 0.56, 0.10),
  ]);
  humidGroup.add(new THREE.Mesh(new THREE.TubeGeometry(vaporPipeCurve, 12, 0.024, 6, false), ptfeMat));

  interactiveMeshes.push({
    mesh: humidGroup,
    nameEn: 'Deionized Ultrasonic / Micro-Steam Humidifier & PTFE Vapor Nozzle',
    nameAr: 'مولد الرطوبة النقية فوق الصوتي / البخاري وحاقن البخار PTFE',
    componentId: 'stb_ich_ultrasonic_steam_humidifier',
  });

  // -------------------------------------------------------------------------
  // D. CAPACITIVE RH SENSOR & CLASS AA PT100 PROBE (stb_ich_capacitive_rh_pt100)
  // -------------------------------------------------------------------------
  const sensorGroup = new THREE.Group();
  sensorGroup.position.set(0.46, 1.38, -0.22);
  group.add(sensorGroup);

  const probeStem = new THREE.Mesh(new THREE.CylinderGeometry(0.020, 0.020, 0.26, 14), steel316Mat);
  probeStem.rotation.z = Math.PI / 2;
  sensorGroup.add(probeStem);

  // Porous sintered PTFE sensor protective cap at tip
  const ptfeCap = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.08, 14), ptfeMat);
  ptfeCap.rotation.z = Math.PI / 2;
  ptfeCap.position.set(-0.15, 0, 0);
  sensorGroup.add(ptfeCap);

  const sensorTrim = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.028, 0.04, 14), pinkMat);
  sensorTrim.rotation.z = Math.PI / 2;
  sensorTrim.position.set(0.08, 0, 0);
  sensorGroup.add(sensorTrim);

  interactiveMeshes.push({
    mesh: sensorGroup,
    nameEn: 'NIST-Traceable Capacitive RH Sensor & Class AA Pt100 Probe',
    nameAr: 'مستشعر الرطوبة السعوي ومجس الحرارة البلاتيني Pt100 Class AA',
    componentId: 'stb_ich_capacitive_rh_pt100',
  });

  // -------------------------------------------------------------------------
  // E. CASCADE COOLING & EPOXY EVAPORATOR COIL (stb_ich_cascade_refrigeration)
  // -------------------------------------------------------------------------
  const coolGroup = new THREE.Group();
  coolGroup.position.set(0, 0.22, -0.28);
  group.add(coolGroup);

  const evapFrame = new THREE.Mesh(new THREE.BoxGeometry(0.92, 0.14, 0.22), darkSlateMat);
  coolGroup.add(evapFrame);

  [-0.24, -0.08, 0.08, 0.24].forEach((cx) => {
    const cuPipe = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.84, 12), copperMat);
    cuPipe.rotation.z = Math.PI / 2;
    cuPipe.position.set(0, 0.02, cx * 0.25);
    coolGroup.add(cuPipe);
  });

  interactiveMeshes.push({
    mesh: coolGroup,
    nameEn: 'Variable-Speed Cooling & Epoxy-Coated Dehumidifying Coil',
    nameAr: 'وحدة التبريد متغيرة السعة وملف التكثيف لإزالة الرطوبة',
    componentId: 'stb_ich_cascade_refrigeration',
  });

  // -------------------------------------------------------------------------
  // F. HEATED GLASS DOOR & 21 CFR PART 11 CONTROLLER (stb_ich_glass_door_scada)
  // -------------------------------------------------------------------------
  const doorCtrlGroup = new THREE.Group();
  group.add(doorCtrlGroup);

  // Inner heated glass viewing door hinged slightly open (18 deg) or framed cleanly on front
  const glassFrame = new THREE.Mesh(new THREE.BoxGeometry(1.18, 1.48, 0.03), steel316Mat);
  glassFrame.position.set(0, 0.92, 0.50);
  // Make inner pane translucent glass with thin steel border strips
  const doorGlass = new THREE.Mesh(new THREE.BoxGeometry(1.08, 1.38, 0.022), glassDoorMat);
  doorGlass.position.set(0, 0.92, 0.50);
  doorCtrlGroup.add(doorGlass);

  // Outer perimeter steel trim + chrome latch handle
  const doorTopBar = new THREE.Mesh(new THREE.BoxGeometry(1.20, 0.05, 0.04), steel316Mat);
  doorTopBar.position.set(0, 1.65, 0.50);
  doorCtrlGroup.add(doorTopBar);
  const doorBotBar = doorTopBar.clone();
  doorBotBar.position.set(0, 0.18, 0.50);
  doorCtrlGroup.add(doorBotBar);

  const doorHandle = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.34, 12), darkSlateMat);
  doorHandle.position.set(0.54, 0.92, 0.55);
  doorCtrlGroup.add(doorHandle);

  // Top Header Control Console with 21 CFR Part 11 OLED Screen
  const headerFascia = new THREE.Mesh(new THREE.BoxGeometry(1.38, 0.20, 0.05), darkSlateMat);
  headerFascia.position.set(0, 1.81, 0.56);
  doorCtrlGroup.add(headerFascia);

  const ichTex = createStabilityScreenTexture(
    'ICH Q1A(R2) • ACCELERATED',
    '40.0 °C',
    '75.0 %RH',
    'ZONE IVb / SET: 40.0°C • 75.0% RH',
    '21 CFR PART 11 • OQ MAPPED ±0.3°C',
    'LOCK • OK',
    '#ec4899'
  );
  const ichScreen = new THREE.Mesh(
    new THREE.PlaneGeometry(0.52, 0.17),
    new THREE.MeshBasicMaterial({ map: ichTex })
  );
  ichScreen.position.set(-0.28, 1.81, 0.588);
  doorCtrlGroup.add(ichScreen);

  const ledMat = new THREE.MeshStandardMaterial({
    color: 0x10b981,
    emissive: 0x10b981,
    emissiveIntensity: 1.6,
  });
  ledMaterials.push(ledMat);
  const statusLed = new THREE.Mesh(new THREE.SphereGeometry(0.022, 12, 10), ledMat);
  statusLed.position.set(0.56, 1.81, 0.59);
  doorCtrlGroup.add(statusLed);

  interactiveMeshes.push({
    mesh: doorCtrlGroup,
    nameEn: 'Heated Anti-Fog Glass Viewing Door & 21 CFR Part 11 Controller',
    nameAr: 'الباب الزجاجي المسخّن مانع الضباب ووحدة التحكم الموثقة',
    componentId: 'stb_ich_glass_door_scada',
  });

  return { group, ledMaterials, interactiveMeshes, rotatingPart: fanRotor };
}

// -----------------------------------------------------------------------------
// 2. ICH Q1B PHOTOSTABILITY TEST CHAMBER (CH-STB-02)
// -----------------------------------------------------------------------------
export function buildRealisticPhotostabilityChamber(accentColor: string): Stability3DAssembly {
  const group = new THREE.Group();
  const ledMaterials: THREE.MeshStandardMaterial[] = [];
  const interactiveMeshes: { mesh: THREE.Object3D; nameEn: string; nameAr: string; componentId?: string }[] = [];

  const bodyMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.24, metalness: 0.16 });
  const darkSlateMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.34, metalness: 0.38 });
  const mirrorAlMat = new THREE.MeshStandardMaterial({ color: 0xf1f5f9, roughness: 0.08, metalness: 0.96 });
  const steelMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.16, metalness: 0.90 });
  const violetMat = new THREE.MeshStandardMaterial({ color: 0x8b5cf6, roughness: 0.25, metalness: 0.25 });
  const ptfeMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.42, metalness: 0.02 });
  const amberUv400Mat = new THREE.MeshPhysicalMaterial({
    color: 0xf59e0b,
    transparent: true,
    opacity: 0.36,
    roughness: 0.06,
    ior: 1.58,
    depthWrite: false,
  });
  const quartzMat = new THREE.MeshPhysicalMaterial({
    color: 0xe0f2fe,
    transparent: true,
    opacity: 0.32,
    roughness: 0.05,
    ior: 1.46,
    depthWrite: false,
  });

  // -------------------------------------------------------------------------
  // A. MIRROR-ANODIZED CHAMBER, UV-400 VIEWPORT & INTERLOCK (stb_photo_uv_interlock_door)
  // -------------------------------------------------------------------------
  const shellGroup = new THREE.Group();
  group.add(shellGroup);

  const bottomPlinth = new THREE.Mesh(new THREE.BoxGeometry(1.52, 0.14, 1.08), darkSlateMat);
  bottomPlinth.position.set(0, 0.07, 0);
  bottomPlinth.castShadow = true;
  shellGroup.add(bottomPlinth);

  const backWall = new THREE.Mesh(new THREE.BoxGeometry(1.52, 1.24, 0.10), bodyMat);
  backWall.position.set(0, 0.76, -0.49);
  backWall.castShadow = true;
  shellGroup.add(backWall);

  const leftWall = new THREE.Mesh(new THREE.BoxGeometry(0.10, 1.24, 0.98), bodyMat);
  leftWall.position.set(-0.71, 0.76, 0);
  leftWall.castShadow = true;
  shellGroup.add(leftWall);

  const rightWall = new THREE.Mesh(new THREE.BoxGeometry(0.10, 1.24, 0.98), bodyMat);
  rightWall.position.set(0.71, 0.76, 0);
  rightWall.castShadow = true;
  shellGroup.add(rightWall);

  // Specular anodized aluminum interior back/side walls reflecting lamps
  const mirrorBack = new THREE.Mesh(new THREE.BoxGeometry(1.28, 0.96, 0.02), mirrorAlMat);
  mirrorBack.position.set(0, 0.74, -0.43);
  shellGroup.add(mirrorBack);

  // UV-400 Amber Protective Door Viewport & Safety Interlock Switch
  const safetyWindow = new THREE.Mesh(new THREE.BoxGeometry(1.18, 0.84, 0.025), amberUv400Mat);
  safetyWindow.position.set(0, 0.74, 0.50);
  shellGroup.add(safetyWindow);

  const interlockSwitch = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.10, 0.05), violetMat);
  interlockSwitch.position.set(0.62, 1.12, 0.48);
  shellGroup.add(interlockSwitch);

  // Top Control Console Housing
  const topControlHood = new THREE.Mesh(new THREE.BoxGeometry(1.52, 0.24, 1.08), darkSlateMat);
  topControlHood.position.set(0, 1.50, 0);
  topControlHood.castShadow = true;
  shellGroup.add(topControlHood);

  const photoTex = createStabilityScreenTexture(
    'ICH Q1B PHOTOSTABILITY • OPT 2',
    '1.20M',
    'lux·h',
    'VIS: 1,240 klux·h  |  UV-A: 215 W·h/m²',
    'CHAMBER TEMP: 25.0 °C  |  QUININE PASS',
    'DOSE • 100%',
    '#a78bfa'
  );
  const photoScreen = new THREE.Mesh(
    new THREE.PlaneGeometry(0.56, 0.19),
    new THREE.MeshBasicMaterial({ map: photoTex })
  );
  photoScreen.position.set(-0.34, 1.50, 0.545);
  shellGroup.add(photoScreen);

  const ledMat = new THREE.MeshStandardMaterial({
    color: 0xa78bfa,
    emissive: 0x8b5cf6,
    emissiveIntensity: 1.6,
  });
  ledMaterials.push(ledMat);
  const led = new THREE.Mesh(new THREE.SphereGeometry(0.022, 12, 10), ledMat);
  led.position.set(0.56, 1.50, 0.545);
  shellGroup.add(led);

  interactiveMeshes.push({
    mesh: shellGroup,
    nameEn: 'Specular Aluminum Chamber, UV-400 Window & Door Interlock',
    nameAr: 'الحجرة العاكسة ونافذة الأمان UV-400 وقاطع الإغلاق الفوري',
    componentId: 'stb_photo_uv_interlock_door',
  });

  // -------------------------------------------------------------------------
  // B. NEAR-UV (320-400 nm) LAMP BANK (stb_photo_uva_fluorescent_bank)
  // -------------------------------------------------------------------------
  const uvaGroup = new THREE.Group();
  uvaGroup.position.set(-0.28, 1.18, 0.0);
  group.add(uvaGroup);

  const uvaMat = new THREE.MeshStandardMaterial({
    color: 0xc4b5fd,
    emissive: 0x7c3aed,
    emissiveIntensity: 2.0,
    roughness: 0.15,
  });
  ledMaterials.push(uvaMat);

  [-0.22, 0.0, 0.22].forEach((uz) => {
    const tube = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.024, 0.56, 14), uvaMat);
    tube.rotation.z = Math.PI / 2;
    tube.position.set(0, 0, uz);
    uvaGroup.add(tube);
  });

  interactiveMeshes.push({
    mesh: uvaGroup,
    nameEn: 'Near-UV (320–400 nm) Borosilicate Fluorescent Lamp Bank',
    nameAr: 'مجموعة مصابيح الأشعة فوق البنفسجية القريبة (UV-A 365 nm)',
    componentId: 'stb_photo_uva_fluorescent_bank',
  });

  // -------------------------------------------------------------------------
  // C. COOL-WHITE DAYLIGHT VISIBLE BANK (stb_photo_d65_visible_bank)
  // -------------------------------------------------------------------------
  const visGroup = new THREE.Group();
  visGroup.position.set(0.30, 1.18, 0.0);
  group.add(visGroup);

  const visMat = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    emissive: 0xe0f2fe,
    emissiveIntensity: 1.9,
    roughness: 0.1,
  });
  ledMaterials.push(visMat);

  [-0.22, 0.0, 0.22].forEach((vz) => {
    const tube = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.024, 0.56, 14), visMat);
    tube.rotation.z = Math.PI / 2;
    tube.position.set(0, 0, vz);
    visGroup.add(tube);
  });

  interactiveMeshes.push({
    mesh: visGroup,
    nameEn: 'ISO 10977 Cool-White Fluorescent Daylight Bank (≥1.2M lux·h)',
    nameAr: 'مجموعة مصابيح الضوء المرئي الأبيض البارد (ISO 10977)',
    componentId: 'stb_photo_d65_visible_bank',
  });

  // -------------------------------------------------------------------------
  // D. QUININE ACTINOMETRY HOLDER & DARK CONTROL TRAY (stb_photo_quinine_actinometry_tray)
  // -------------------------------------------------------------------------
  const trayGroup = new THREE.Group();
  trayGroup.position.set(0, 0.56, 0.02);
  group.add(trayGroup);

  const mirrorShelf = new THREE.Mesh(new THREE.BoxGeometry(1.20, 0.03, 0.80), mirrorAlMat);
  trayGroup.add(mirrorShelf);

  // Two 1 cm Quartz Quinine Actinometry cells (Exposed clear vs. Foil-wrapped Dark)
  const quinExposed = new THREE.Mesh(new THREE.BoxGeometry(0.055, 0.14, 0.055), quartzMat);
  quinExposed.position.set(-0.34, 0.085, 0.16);
  trayGroup.add(quinExposed);

  const quinFoilDark = new THREE.Mesh(new THREE.BoxGeometry(0.060, 0.145, 0.060), steelMat);
  quinFoilDark.position.set(-0.22, 0.088, 0.16);
  trayGroup.add(quinFoilDark);

  // Exposed open drug Petri dishes + Foil-wrapped dark control blister pack
  [-0.02, 0.18].forEach((dx) => {
    const dish = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.028, 12), quartzMat);
    dish.position.set(dx, 0.03, 0.04);
    trayGroup.add(dish);
  });
  const darkBlister = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.03, 0.14), steelMat);
  darkBlister.position.set(0.38, 0.03, 0.04);
  trayGroup.add(darkBlister);

  interactiveMeshes.push({
    mesh: trayGroup,
    nameEn: 'Quinine Actinometry Quartz Cells & Dark Control Shelf',
    nameAr: 'خلايا أكتينومتري الكينين الكوارتزية وصينية شاهد الظلام',
    componentId: 'stb_photo_quinine_actinometry_tray',
  });

  // -------------------------------------------------------------------------
  // E. CALIBRATED UV-A RADIOMETER & LUXMETER PROBES (stb_photo_radiometer_luxmeter)
  // -------------------------------------------------------------------------
  const radGroup = new THREE.Group();
  radGroup.position.set(0.42, 0.62, 0.28);
  group.add(radGroup);

  [-0.08, 0.08].forEach((rx, idx) => {
    const puck = new THREE.Mesh(new THREE.CylinderGeometry(0.048, 0.052, 0.045, 16), darkSlateMat);
    puck.position.set(rx, 0, 0);
    radGroup.add(puck);
    const diffuser = new THREE.Mesh(
      new THREE.CylinderGeometry(0.034, 0.034, 0.015, 14),
      idx === 0 ? ptfeMat : violetMat
    );
    diffuser.position.set(rx, 0.028, 0);
    radGroup.add(diffuser);
  });

  interactiveMeshes.push({
    mesh: radGroup,
    nameEn: 'NIST-Traceable UV-A Radiometer & V(λ) Luxmeter Probes',
    nameAr: 'كاشف الأشعة فوق البنفسجية ومقياس اللوكس المعايران على مستوى الرف',
    componentId: 'stb_photo_radiometer_luxmeter',
  });

  // -------------------------------------------------------------------------
  // F. ACTIVE 25.0 °C COOLING & LAMP LOFT EXHAUST (stb_photo_cooling_airflow_jacket)
  // -------------------------------------------------------------------------
  const coolGroup = new THREE.Group();
  coolGroup.position.set(0, 0.28, 0);
  group.add(coolGroup);

  const lowerPlenum = new THREE.Mesh(new THREE.BoxGeometry(1.24, 0.16, 0.86), darkSlateMat);
  coolGroup.add(lowerPlenum);

  // Quartz thermal-isolation glass sheet below lamps
  const lampDivider = new THREE.Mesh(new THREE.BoxGeometry(1.26, 0.02, 0.88), quartzMat);
  lampDivider.position.set(0, 0.80, 0);
  coolGroup.add(lampDivider);

  interactiveMeshes.push({
    mesh: coolGroup,
    nameEn: 'Active 25.0 °C Cooling Loop & Lamp Heat Exhaust Isolation',
    nameAr: 'منظومة التبريد النشط 25.0 °C وعزل حرارة المصابيح',
    componentId: 'stb_photo_cooling_airflow_jacket',
  });

  return { group, ledMaterials, interactiveMeshes };
}

// -----------------------------------------------------------------------------
// 3. FREEZE-THAW & THERMAL EXCURSION STABILITY CHAMBER (CH-STB-03)
// -----------------------------------------------------------------------------
export function buildRealisticThermalCyclingChamber(accentColor: string): Stability3DAssembly {
  const group = new THREE.Group();
  const ledMaterials: THREE.MeshStandardMaterial[] = [];
  const interactiveMeshes: { mesh: THREE.Object3D; nameEn: string; nameAr: string; componentId?: string }[] = [];

  const bodyMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.25, metalness: 0.18 });
  const darkSlateMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.34, metalness: 0.38 });
  const steel316Mat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.15, metalness: 0.92 });
  const cryoBlueMat = new THREE.MeshStandardMaterial({ color: 0x0284c7, roughness: 0.24, metalness: 0.30 });
  const copperMat = new THREE.MeshStandardMaterial({ color: 0xb45309, roughness: 0.25, metalness: 0.86 });
  const siliconeMat = new THREE.MeshStandardMaterial({ color: 0x38bdf8, roughness: 0.45, metalness: 0.05 });
  const glassMat = new THREE.MeshPhysicalMaterial({
    color: 0xe0f2fe,
    transparent: true,
    opacity: 0.34,
    roughness: 0.06,
    ior: 1.5,
    depthWrite: false,
  });

  // -------------------------------------------------------------------------
  // A. RUGGED CHAMBER, 316L WIRE RACKS & CONTAINMENT TRAYS (stb_cyc_epoxy_tray_racks)
  // -------------------------------------------------------------------------
  const rackGroup = new THREE.Group();
  group.add(rackGroup);

  const plinth = new THREE.Mesh(new THREE.BoxGeometry(1.44, 0.28, 1.12), darkSlateMat);
  plinth.position.set(0, 0.14, 0);
  plinth.castShadow = true;
  rackGroup.add(plinth);

  const backWall = new THREE.Mesh(new THREE.BoxGeometry(1.44, 1.38, 0.12), bodyMat);
  backWall.position.set(0, 0.97, -0.50);
  backWall.castShadow = true;
  rackGroup.add(backWall);

  const leftWall = new THREE.Mesh(new THREE.BoxGeometry(0.12, 1.38, 1.00), bodyMat);
  leftWall.position.set(-0.66, 0.97, 0);
  leftWall.castShadow = true;
  rackGroup.add(leftWall);

  const rightWall = new THREE.Mesh(new THREE.BoxGeometry(0.12, 1.38, 1.00), bodyMat);
  rightWall.position.set(0.66, 0.97, 0);
  rightWall.castShadow = true;
  rackGroup.add(rightWall);

  const topLid = new THREE.Mesh(new THREE.BoxGeometry(1.44, 0.24, 1.12), bodyMat);
  topLid.position.set(0, 1.78, 0);
  topLid.castShadow = true;
  rackGroup.add(topLid);

  // 2 Heavy 316L shelves + spill catch trays holding parenteral glass vials
  [0.62, 1.08].forEach((sy) => {
    const trayPan = new THREE.Mesh(new THREE.BoxGeometry(1.12, 0.035, 0.84), steel316Mat);
    trayPan.position.set(0, sy, 0.02);
    rackGroup.add(trayPan);

    for (let vx = -0.36; vx <= 0.36; vx += 0.18) {
      const vial = new THREE.Mesh(new THREE.CylinderGeometry(0.044, 0.044, 0.15, 14), glassMat);
      vial.position.set(vx, sy + 0.095, 0.12);
      rackGroup.add(vial);
      const crimp = new THREE.Mesh(new THREE.CylinderGeometry(0.026, 0.026, 0.025, 12), cryoBlueMat);
      crimp.position.set(vx, sy + 0.18, 0.12);
      rackGroup.add(crimp);
    }
  });

  interactiveMeshes.push({
    mesh: rackGroup,
    nameEn: 'Heavy-Duty 316L Wire Shelves & Vial Spill-Containment Trays',
    nameAr: 'الأرفف الفولاذية 316L وصواني احتواء القوارير المبردة',
    componentId: 'stb_cyc_epoxy_tray_racks',
  });

  // -------------------------------------------------------------------------
  // B. TRIPLE-LIP SILICONE DOOR SEAL & HEATED MULLION (stb_cyc_silicone_triple_seal)
  // -------------------------------------------------------------------------
  const sealGroup = new THREE.Group();
  sealGroup.position.set(0, 0.97, 0.51);
  group.add(sealGroup);

  const doorGlass = new THREE.Mesh(new THREE.BoxGeometry(1.06, 1.24, 0.025), glassMat);
  sealGroup.add(doorGlass);

  // Triple cryo-flexible blue silicone perimeter gasket frame
  const topSeal = new THREE.Mesh(new THREE.BoxGeometry(1.18, 0.045, 0.04), siliconeMat);
  topSeal.position.set(0, 0.65, 0);
  sealGroup.add(topSeal);
  const botSeal = topSeal.clone();
  botSeal.position.set(0, -0.65, 0);
  sealGroup.add(botSeal);

  const leftSeal = new THREE.Mesh(new THREE.BoxGeometry(0.045, 1.34, 0.04), siliconeMat);
  leftSeal.position.set(-0.57, 0, 0);
  sealGroup.add(leftSeal);
  const rightSeal = leftSeal.clone();
  rightSeal.position.set(0.57, 0, 0);
  sealGroup.add(rightSeal);

  interactiveMeshes.push({
    mesh: sealGroup,
    nameEn: 'Triple-Lip Cryo-Silicone Door Gasket & Heated Perimeter Frame',
    nameAr: 'حشوة الباب السيليكونية الثلاثية وإطار التدفئة مانع الصقيع',
    componentId: 'stb_cyc_silicone_triple_seal',
  });

  // -------------------------------------------------------------------------
  // C. VIAL-CORE PRODUCT SIMULANT PT100 PROBE (stb_cyc_product_core_pt100)
  // -------------------------------------------------------------------------
  const coreGroup = new THREE.Group();
  coreGroup.position.set(0.18, 0.66, 0.06);
  group.add(coreGroup);

  const ballastVial = new THREE.Mesh(new THREE.CylinderGeometry(0.068, 0.068, 0.22, 16), glassMat);
  ballastVial.position.set(0, 0.11, 0);
  coreGroup.add(ballastVial);
  const glycerolFill = new THREE.Mesh(
    new THREE.CylinderGeometry(0.058, 0.058, 0.16, 14),
    new THREE.MeshStandardMaterial({ color: 0x38bdf8, roughness: 0.2 })
  );
  glycerolFill.position.set(0, 0.08, 0);
  coreGroup.add(glycerolFill);

  const coreNeedle = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.30, 12), steel316Mat);
  coreNeedle.position.set(0, 0.18, 0);
  coreGroup.add(coreNeedle);

  const flexCable = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, 0.33, 0),
    new THREE.Vector3(0.24, 0.42, -0.08),
    new THREE.Vector3(0.46, 0.36, -0.18),
  ]);
  coreGroup.add(new THREE.Mesh(new THREE.TubeGeometry(flexCable, 12, 0.010, 6, false), cryoBlueMat));

  interactiveMeshes.push({
    mesh: coreGroup,
    nameEn: 'Vial-Core Product Simulant Pt100 Probe (Glycerol Ballast)',
    nameAr: 'مسبار قياس حرارة قلب القارورة المغمور في محلول المحاكاة',
    componentId: 'stb_cyc_product_core_pt100',
  });

  // -------------------------------------------------------------------------
  // D. R449A REFRIGERATION & HOT-GAS BYPASS COMPRESSOR (stb_cyc_lowtemp_compressor)
  // -------------------------------------------------------------------------
  const compGroup = new THREE.Group();
  compGroup.position.set(0.32, 0.14, 0);
  group.add(compGroup);

  const compDrum = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 0.22, 12), cryoBlueMat);
  compDrum.position.set(0.14, 0.04, 0.05);
  compGroup.add(compDrum);

  const condenserCoil = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.18, 0.24), copperMat);
  condenserCoil.position.set(-0.22, 0.04, 0.05);
  compGroup.add(condenserCoil);

  interactiveMeshes.push({
    mesh: compGroup,
    nameEn: 'Low-GWP R449A Refrigeration & Hot-Gas Bypass System',
    nameAr: 'ضاغط التبريد المنخفض وصمام تمرير الغاز الساخن (-20 °C)',
    componentId: 'stb_cyc_lowtemp_compressor',
  });

  // -------------------------------------------------------------------------
  // E. FINNED INCOLOY 800 AIR HEATER & DEFROST BANK (stb_cyc_nichrome_heater_bank)
  // -------------------------------------------------------------------------
  const heatGroup = new THREE.Group();
  heatGroup.position.set(-0.24, 0.38, -0.34);
  group.add(heatGroup);

  [-0.06, 0.06].forEach((hy) => {
    const rod = new THREE.Mesh(
      new THREE.CylinderGeometry(0.022, 0.022, 0.78, 14),
      new THREE.MeshStandardMaterial({ color: 0xf97316, emissive: 0xea580c, emissiveIntensity: 0.7 })
    );
    rod.rotation.z = Math.PI / 2;
    rod.position.set(0.22, hy, 0);
    heatGroup.add(rod);
  });

  interactiveMeshes.push({
    mesh: heatGroup,
    nameEn: 'Finned Incoloy 800 Air Heater Bank & Defrost Elements',
    nameAr: 'مجموعة سخانات الهواء ذات الزعانف (+60 °C وإذابة الصقيع)',
    componentId: 'stb_cyc_nichrome_heater_bank',
  });

  // -------------------------------------------------------------------------
  // F. MULTI-SEGMENT RAMP/SOAK & MKT CONTROLLER (stb_cyc_ramp_logger_controller)
  // -------------------------------------------------------------------------
  const ctrlGroup = new THREE.Group();
  ctrlGroup.position.set(0, 1.78, 0.56);
  group.add(ctrlGroup);

  const fascia = new THREE.Mesh(new THREE.BoxGeometry(1.40, 0.22, 0.05), darkSlateMat);
  ctrlGroup.add(fascia);

  const cycTex = createStabilityScreenTexture(
    'FREEZE-THAW • RAMP CONTROLLER',
    '-20.0 °C',
    'CYCLE 2/3',
    'CORE VIAL: -19.8 °C  |  NEXT: +40.0 °C',
    'MKT: 14.2 °C  |  HOT-GAS DEFROST ARMED',
    'RAMP • RUN',
    '#38bdf8'
  );
  const cycScreen = new THREE.Mesh(
    new THREE.PlaneGeometry(0.56, 0.19),
    new THREE.MeshBasicMaterial({ map: cycTex })
  );
  cycScreen.position.set(-0.32, 0, 0.028);
  ctrlGroup.add(cycScreen);

  const ledMat = new THREE.MeshStandardMaterial({
    color: 0x38bdf8,
    emissive: 0x0ea5e9,
    emissiveIntensity: 1.6,
  });
  ledMaterials.push(ledMat);
  const led = new THREE.Mesh(new THREE.SphereGeometry(0.022, 12, 10), ledMat);
  led.position.set(0.56, 0, 0.03);
  ctrlGroup.add(led);

  interactiveMeshes.push({
    mesh: ctrlGroup,
    nameEn: 'Multi-Segment Ramp/Soak Controller & MKT 21 CFR Part 11 Logger',
    nameAr: 'وحدة برمجة الدورات الزمنية وحساب متوسط الحرارة الحركي MKT',
    componentId: 'stb_cyc_ramp_logger_controller',
  });

  return { group, ledMaterials, interactiveMeshes };
}
