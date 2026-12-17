// Photorealistic Procedural 3D Assemblies for Electrochemistry & Water Quality Instruments:
// 1. Research-Grade Benchtop pH / mV / ORP Meter (CH-PH-01) - generic_ph_meter
// 2. Pharmaceutical Water Conductivity, Resistivity & TDS Meter (CH-PH-02) - generic_conductivity_meter
// 3. Ion-Selective Electrode (ISE) & Potentiometric Ion Analyzer (CH-PH-03) - generic_ise_meter
// 4. Total Organic Carbon (TOC) Analyzer (CH-PH-04) - generic_toc_analyzer
// 5. Optical Luminescence (LDO) & Polarographic Dissolved Oxygen / BOD Meter (CH-PH-05) - generic_dissolved_oxygen_meter
// 6. Precision Circulating Thermostatic Calibration Water Bath 25.0 °C (CH-PH-06) - generic_thermostatic_water_bath
import * as THREE from 'three';

export interface PhConductivity3DAssembly {
  group: THREE.Group;
  ledMaterials: THREE.MeshStandardMaterial[];
  interactiveMeshes: { mesh: THREE.Object3D; nameEn: string; nameAr: string; componentId?: string }[];
  rotatingPart?: THREE.Object3D;
}

function createMeterScreenTexture(
  title: string,
  primaryReading: string,
  unit: string,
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
    // Deep instrument OLED screen background
    const grad = ctx.createLinearGradient(0, 0, 0, 340);
    grad.addColorStop(0, '#040b18');
    grad.addColorStop(1, '#0b182e');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 512, 340);

    // Subtle grid lines
    ctx.strokeStyle = 'rgba(56, 189, 248, 0.08)';
    ctx.lineWidth = 1;
    for (let y = 48; y < 340; y += 36) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(512, y);
      ctx.stroke();
    }

    // Header bar
    ctx.fillStyle = '#0f2342';
    ctx.fillRect(0, 0, 512, 46);
    ctx.fillStyle = accentHex;
    ctx.fillRect(0, 44, 512, 3);

    ctx.fillStyle = '#e2e8f0';
    ctx.font = 'bold 20px monospace';
    ctx.fillText(title, 18, 30);

    // Status pill
    ctx.fillStyle = 'rgba(16, 185, 129, 0.22)';
    ctx.fillRect(346, 10, 148, 26);
    ctx.strokeStyle = '#10b981';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(346, 10, 148, 26);
    ctx.fillStyle = '#34d399';
    ctx.font = 'bold 14px monospace';
    ctx.fillText(statusBadge, 356, 28);

    // Main digital readout
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 74px monospace';
    ctx.fillText(primaryReading, 22, 134);

    ctx.fillStyle = accentHex;
    ctx.font = 'bold 30px monospace';
    ctx.fillText(unit, 326, 132);

    // Divider line
    ctx.strokeStyle = 'rgba(148, 163, 184, 0.25)';
    ctx.beginPath();
    ctx.moveTo(20, 160);
    ctx.lineTo(492, 160);
    ctx.stroke();

    // Secondary diagnostic lines
    ctx.fillStyle = '#94a3b8';
    ctx.font = 'bold 20px monospace';
    ctx.fillText(secondaryLine1, 22, 198);

    ctx.fillStyle = '#cbd5e1';
    ctx.font = '18px monospace';
    ctx.fillText(secondaryLine2, 22, 234);

    // Bottom softkey strip
    ctx.fillStyle = '#071326';
    ctx.fillRect(0, 272, 512, 68);
    const keys = ['CAL', 'READ', 'MODE', 'GLP', 'LOG'];
    keys.forEach((k, idx) => {
      const kx = 18 + idx * 96;
      ctx.fillStyle = idx === 1 ? accentHex : '#1e293b';
      ctx.fillRect(kx, 286, 84, 38);
      ctx.fillStyle = idx === 1 ? '#040b18' : '#e2e8f0';
      ctx.font = 'bold 17px monospace';
      ctx.fillText(k, kx + 20, 311);
    });
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  return tex;
}

function createBottleLabelTexture(label: string, sub: string, bgHex: string, textHex = '#ffffff'): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 128;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#f8fafc';
    ctx.fillRect(0, 0, 256, 128);
    ctx.fillStyle = bgHex;
    ctx.fillRect(0, 0, 256, 56);
    ctx.fillStyle = textHex;
    ctx.font = 'bold 28px monospace';
    ctx.fillText(label, 18, 38);
    ctx.fillStyle = '#0f172a';
    ctx.font = 'bold 20px monospace';
    ctx.fillText(sub, 18, 92);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  return tex;
}

// -----------------------------------------------------------------------------
// 1. RESEARCH-GRADE BENCHTOP pH / mV / ORP METER (CH-PH-01)
// -----------------------------------------------------------------------------
export function buildRealisticPhMeter(accentColor: string): PhConductivity3DAssembly {
  const group = new THREE.Group();
  const ledMaterials: THREE.MeshStandardMaterial[] = [];
  const interactiveMeshes: { mesh: THREE.Object3D; nameEn: string; nameAr: string; componentId?: string }[] = [];

  // Realistic Lab PBR Materials
  const pbtChassisMat = new THREE.MeshStandardMaterial({ color: 0xf1f5f9, roughness: 0.28, metalness: 0.12 });
  const darkBezelMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.35, metalness: 0.35 });
  const accentBlueMat = new THREE.MeshStandardMaterial({ color: 0x0284c7, roughness: 0.3, metalness: 0.25 });
  const anodizedArmMat = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.32, metalness: 0.65 });
  const steelMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.18, metalness: 0.92 });
  const goldMat = new THREE.MeshStandardMaterial({ color: 0xfbbf24, roughness: 0.2, metalness: 0.95 });
  const ptfeMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.45, metalness: 0.02 });
  const glassMat = new THREE.MeshPhysicalMaterial({
    color: 0xe0f2fe,
    transparent: true,
    opacity: 0.42,
    transmission: 0.85,
    roughness: 0.06,
    ior: 1.5,
  });
  const lithiaBulbMat = new THREE.MeshPhysicalMaterial({
    color: 0x38bdf8,
    transparent: true,
    opacity: 0.72,
    transmission: 0.65,
    roughness: 0.05,
    ior: 1.52,
  });

  // -------------------------------------------------------------------------
  // A. BENCHTOP METER CONSOLE & GLP TERMINAL (ph_glp_calibration_terminal)
  // -------------------------------------------------------------------------
  const consoleGroup = new THREE.Group();
  consoleGroup.position.set(-0.55, 0, 0);
  group.add(consoleGroup);

  // 4 anti-slip rubber feet (grounded cleanly at y = 0)
  const footGeo = new THREE.CylinderGeometry(0.05, 0.055, 0.04, 16);
  [
    [-0.42, 0.02, -0.45],
    [0.42, 0.02, -0.45],
    [-0.42, 0.02, 0.45],
    [0.42, 0.02, 0.45],
  ].forEach(([fx, fy, fz]) => {
    const foot = new THREE.Mesh(footGeo, darkBezelMat);
    foot.position.set(fx, fy, fz);
    consoleGroup.add(foot);
  });

  // Main rear instrument housing (PBT/PC solvent-proof body)
  const rearHousing = new THREE.Mesh(new THREE.BoxGeometry(1.06, 0.42, 0.72), pbtChassisMat);
  rearHousing.position.set(0, 0.25, -0.14);
  rearHousing.castShadow = true;
  rearHousing.receiveShadow = true;
  consoleGroup.add(rearHousing);

  // Sloped front console assembly
  const slopeGroup = new THREE.Group();
  slopeGroup.position.set(0, 0.24, 0.22);
  slopeGroup.rotation.x = 0.48; // Tilted toward viewer
  consoleGroup.add(slopeGroup);

  const frontDeck = new THREE.Mesh(new THREE.BoxGeometry(1.04, 0.18, 0.66), pbtChassisMat);
  frontDeck.castShadow = true;
  slopeGroup.add(frontDeck);

  // Blue laboratory trim stripe
  const trimBar = new THREE.Mesh(new THREE.BoxGeometry(1.05, 0.035, 0.05), accentBlueMat);
  trimBar.position.set(0, 0.085, 0.30);
  slopeGroup.add(trimBar);

  // Capacitive Glass Bezel + Screen (local plane faces +Y -> rotates cleanly -PI/2)
  const screenBezel = new THREE.Mesh(new THREE.BoxGeometry(0.86, 0.02, 0.50), darkBezelMat);
  screenBezel.position.set(0, 0.095, -0.02);
  slopeGroup.add(screenBezel);

  const phScreenTex = createMeterScreenTexture(
    'pH / mV / ORP ANALYZER',
    '7.002',
    'pH',
    'EMF: -0.1 mV  |  ATC: 25.0 °C',
    'SLOPE: 99.4% | OFFSET: +1.8 mV | USP <791>',
    'READY • GLP',
    '#38bdf8'
  );
  const phDisplay = new THREE.Mesh(
    new THREE.PlaneGeometry(0.80, 0.44),
    new THREE.MeshBasicMaterial({ map: phScreenTex })
  );
  phDisplay.rotation.x = -Math.PI / 2;
  phDisplay.position.set(0, 0.107, -0.02);
  slopeGroup.add(phDisplay);

  // Green/Cyan GLP Status LED
  const glpLedMat = new THREE.MeshStandardMaterial({
    color: 0x10b981,
    emissive: 0x10b981,
    emissiveIntensity: 1.6,
  });
  ledMaterials.push(glpLedMat);
  const glpLed = new THREE.Mesh(new THREE.SphereGeometry(0.018, 12, 10), glpLedMat);
  glpLed.position.set(0.38, 0.105, 0.26);
  slopeGroup.add(glpLed);

  interactiveMeshes.push({
    mesh: consoleGroup,
    nameEn: 'GLP Multi-Point Calibration Terminal & 21 CFR Part 11 Console',
    nameAr: 'معالج المعايرة المتعددة وبروتوكول التدقيق الإلكتروني GLP',
    componentId: 'ph_glp_calibration_terminal',
  });

  // -------------------------------------------------------------------------
  // B. >10¹² Ω ELECTROMETER HUB & GOLD BNC + COAX CABLE (ph_high_impedance_electrometer)
  // -------------------------------------------------------------------------
  const electrometerGroup = new THREE.Group();
  group.add(electrometerGroup);

  const portPanel = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.24, 0.06), darkBezelMat);
  portPanel.position.set(-0.22, 0.30, -0.52);
  electrometerGroup.add(portPanel);

  // Gold-plated BNC connector + PTFE standoff ring
  const ptfeRing = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.03, 12), ptfeMat);
  ptfeRing.rotation.x = Math.PI / 2;
  ptfeRing.position.set(-0.29, 0.31, -0.56);
  electrometerGroup.add(ptfeRing);

  const bncSocket = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.08, 12), goldMat);
  bncSocket.rotation.x = Math.PI / 2;
  bncSocket.position.set(-0.29, 0.31, -0.59);
  electrometerGroup.add(bncSocket);

  // Mini-DIN ATC jack
  const atcSocket = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.028, 0.06, 16), steelMat);
  atcSocket.rotation.x = Math.PI / 2;
  atcSocket.position.set(-0.14, 0.31, -0.58);
  electrometerGroup.add(atcSocket);

  // Coaxial low-noise cable arching to pH electrode cap
  const coaxCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-0.29, 0.31, -0.62),
    new THREE.Vector3(-0.18, 0.45, -0.78),
    new THREE.Vector3(0.28, 1.38, -0.35),
    new THREE.Vector3(0.54, 1.24, 0.02),
  ]);
  const coaxCable = new THREE.Mesh(
    new THREE.TubeGeometry(coaxCurve, 12, 0.016, 6, false),
    new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.6, metalness: 0.1 })
  );
  electrometerGroup.add(coaxCable);

  // Secondary thin ATC wire routing to Pt1000 sensor
  const atcCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-0.14, 0.31, -0.60),
    new THREE.Vector3(-0.02, 0.42, -0.72),
    new THREE.Vector3(0.45, 1.26, -0.24),
    new THREE.Vector3(0.68, 1.12, -0.02),
  ]);
  const atcCable = new THREE.Mesh(
    new THREE.TubeGeometry(atcCurve, 12, 0.011, 6, false),
    new THREE.MeshStandardMaterial({ color: 0x475569, roughness: 0.55 })
  );
  electrometerGroup.add(atcCable);

  interactiveMeshes.push({
    mesh: electrometerGroup,
    nameEn: 'Ultra-High-Impedance Electrometer (>10¹² Ω) & Gold BNC Hub',
    nameAr: 'دائرة الإلكترومتر فائقة الممانعة (>10¹² Ω) وكابل المحور الذهبي',
    componentId: 'ph_high_impedance_electrometer',
  });

  // -------------------------------------------------------------------------
  // C. ARTICULATED PARALLELOGRAM ELECTRODE ARM (ph_articulated_electrode_arm)
  // -------------------------------------------------------------------------
  const armGroup = new THREE.Group();
  group.add(armGroup);

  // Heavy weighted anti-tip cast base
  const standBase = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.35, 0.08, 12), darkBezelMat);
  standBase.position.set(0.58, 0.04, -0.25);
  standBase.castShadow = true;
  standBase.receiveShadow = true;
  armGroup.add(standBase);

  // Anodized vertical column
  const standPost = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.032, 0.92, 16), steelMat);
  standPost.position.set(0.58, 0.50, -0.28);
  standPost.castShadow = true;
  armGroup.add(standPost);

  // Lower pivot collar
  const pivotCollar = new THREE.Mesh(new THREE.CylinderGeometry(0.052, 0.052, 0.11, 16), anodizedArmMat);
  pivotCollar.position.set(0.58, 0.68, -0.28);
  armGroup.add(pivotCollar);

  // Dual parallel parallelogram bars extending forward over sample beaker
  const upperBar = new THREE.Mesh(new THREE.BoxGeometry(0.045, 0.028, 0.42), anodizedArmMat);
  upperBar.position.set(0.58, 0.98, -0.10);
  upperBar.rotation.x = -0.35;
  armGroup.add(upperBar);

  const lowerBar = new THREE.Mesh(new THREE.BoxGeometry(0.045, 0.028, 0.42), anodizedArmMat);
  lowerBar.position.set(0.58, 0.89, -0.10);
  lowerBar.rotation.x = -0.35;
  armGroup.add(lowerBar);

  // Multi-electrode vertical PEI/ABS holder head
  const holderHead = new THREE.Mesh(new THREE.BoxGeometry(0.30, 0.08, 0.14), accentBlueMat);
  holderHead.position.set(0.60, 0.98, 0.08);
  holderHead.castShadow = true;
  armGroup.add(holderHead);

  interactiveMeshes.push({
    mesh: armGroup,
    nameEn: 'Articulated Parallel-Action Electrode Stand & Anti-Tip Base',
    nameAr: 'الذراع المفصلي المتوازي لحمل الأقطاب والقاعدة الثقيلة',
    componentId: 'ph_articulated_electrode_arm',
  });

  // -------------------------------------------------------------------------
  // D. DOUBLE-JUNCTION Ag/AgCl REFERENCE ELECTRODE BODY (ph_double_junction_ref)
  // -------------------------------------------------------------------------
  const refProbeGroup = new THREE.Group();
  refProbeGroup.position.set(0.54, 0, 0.04);
  group.add(refProbeGroup);

  // Borosilicate 3.3 shaft
  const electrodeBody = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.036, 0.72, 12), glassMat);
  electrodeBody.position.set(0, 0.76, 0);
  electrodeBody.castShadow = true;
  refProbeGroup.add(electrodeBody);

  // Inner Double-Junction Ag/AgCl chamber & wire
  const innerRefTube = new THREE.Mesh(
    new THREE.CylinderGeometry(0.015, 0.015, 0.54, 16),
    new THREE.MeshStandardMaterial({ color: 0xfef3c7, transparent: true, opacity: 0.72, roughness: 0.2 })
  );
  innerRefTube.position.set(0, 0.76, 0);
  refProbeGroup.add(innerRefTube);

  const silverWire = new THREE.Mesh(new THREE.CylinderGeometry(0.004, 0.004, 0.48, 10), steelMat);
  silverWire.position.set(0, 0.79, 0);
  refProbeGroup.add(silverWire);

  // Blue top BNC cap & KCl fill sleeve
  const topCap = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.12, 12), accentBlueMat);
  topCap.position.set(0, 1.18, 0);
  refProbeGroup.add(topCap);

  const kclFillCap = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, 0.04, 12), ptfeMat);
  kclFillCap.rotation.z = Math.PI / 3;
  kclFillCap.position.set(0.042, 1.07, 0);
  refProbeGroup.add(kclFillCap);

  // Porous Ceramic ZrO2 / PTFE Annular Diaphragm frit ring near tip
  const diaphragmFrit = new THREE.Mesh(new THREE.CylinderGeometry(0.038, 0.038, 0.035, 12), ptfeMat);
  diaphragmFrit.position.set(0, 0.44, 0);
  refProbeGroup.add(diaphragmFrit);

  interactiveMeshes.push({
    mesh: refProbeGroup,
    nameEn: 'Double-Junction Ag/AgCl Reference Cell & ZrO₂/PTFE Diaphragm',
    nameAr: 'نصف الخلية المرجعي ثنائي الوصلة والغشاء المسامي ZrO₂/PTFE',
    componentId: 'ph_double_junction_ref',
  });

  // -------------------------------------------------------------------------
  // E. HYDRATED LITHIA-SILICATE GLASS BULB + SAMPLE BEAKER (ph_glass_sensing_membrane)
  // -------------------------------------------------------------------------
  const bulbGroup = new THREE.Group();
  bulbGroup.position.set(0.54, 0, 0.04);
  group.add(bulbGroup);

  const neckStem = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.028, 0.05, 12), glassMat);
  neckStem.position.set(0, 0.38, 0);
  bulbGroup.add(neckStem);

  const glassBulb = new THREE.Mesh(new THREE.SphereGeometry(0.040, 12, 10), lithiaBulbMat);
  glassBulb.position.set(0, 0.33, 0);
  bulbGroup.add(glassBulb);

  // Protective slotted guard ring around tip (typical research probe)
  const guardCollar = new THREE.Mesh(new THREE.CylinderGeometry(0.043, 0.043, 0.03, 12), darkBezelMat);
  guardCollar.position.set(0, 0.39, 0);
  bulbGroup.add(guardCollar);

  // Sample Beaker + Buffer Solution + PTFE Stir Bar directly beneath probe
  const beaker = new THREE.Mesh(new THREE.CylinderGeometry(0.21, 0.19, 0.44, 12, 1, true), glassMat);
  beaker.position.set(0.06, 0.24, 0.01);
  bulbGroup.add(beaker);

  const beakerBottom = new THREE.Mesh(new THREE.CylinderGeometry(0.19, 0.19, 0.02, 12), glassMat);
  beakerBottom.position.set(0.06, 0.03, 0.01);
  bulbGroup.add(beakerBottom);

  const sampleFluid = new THREE.Mesh(
    new THREE.CylinderGeometry(0.185, 0.18, 0.26, 12),
    new THREE.MeshPhysicalMaterial({ color: 0xbae6fd, transparent: true, opacity: 0.48, roughness: 0.08 })
  );
  sampleFluid.position.set(0.06, 0.17, 0.01);
  bulbGroup.add(sampleFluid);

  const stirFlea = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.11, 12), ptfeMat);
  stirFlea.rotation.z = Math.PI / 2;
  stirFlea.position.set(0.06, 0.06, 0.01);
  bulbGroup.add(stirFlea);

  interactiveMeshes.push({
    mesh: bulbGroup,
    nameEn: 'Hydrated Lithia-Silicate Ion-Exchange Glass Sensing Bulb',
    nameAr: 'بصلة الغشاء الزجاجي الحساس لأيونات الهيدروجين (سيليكات الليثيوم)',
    componentId: 'ph_glass_sensing_membrane',
  });

  // -------------------------------------------------------------------------
  // F. Pt1000 ATC PROBE + NIST BUFFER BOTTLES (ph_atc_temp_probe)
  // -------------------------------------------------------------------------
  const atcGroup = new THREE.Group();
  group.add(atcGroup);

  const atcSheath = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, 0.68, 16), steelMat);
  atcSheath.position.set(0.68, 0.72, 0.06);
  atcGroup.add(atcSheath);

  const atcTip = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.010, 0.06, 16), steelMat);
  atcTip.position.set(0.68, 0.35, 0.06);
  atcGroup.add(atcTip);

  const atcCap = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.08, 14), darkBezelMat);
  atcCap.position.set(0.68, 1.09, 0.06);
  atcGroup.add(atcCap);

  // Three NIST Color-Coded Calibration Buffer Bottles beside stand
  const buffers = [
    { label: 'pH 4.01', sub: 'NIST PHTH', color: 0xef4444, hex: '#dc2626', x: 0.92, z: -0.52 },
    { label: 'pH 7.00', sub: 'NIST PHOS', color: 0xf59e0b, hex: '#d97706', x: 1.12, z: -0.32 },
    { label: 'pH 10.01', sub: 'NIST BOR', color: 0x0284c7, hex: '#0284c7', x: 1.08, z: -0.04 },
  ];
  buffers.forEach((b) => {
    const bMat = new THREE.MeshStandardMaterial({ color: b.color, roughness: 0.3, metalness: 0.1 });
    const bottle = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.085, 0.28, 12), pbtChassisMat);
    bottle.position.set(b.x, 0.14, b.z);
    bottle.castShadow = true;
    atcGroup.add(bottle);

    const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.055, 16), bMat);
    cap.position.set(b.x, 0.305, b.z);
    atcGroup.add(cap);

    const lblTex = createBottleLabelTexture(b.label, b.sub, b.hex);
    const lblMesh = new THREE.Mesh(
      new THREE.CylinderGeometry(0.087, 0.087, 0.15, 12, 1, true, -0.7, 1.4),
      new THREE.MeshBasicMaterial({ map: lblTex })
    );
    lblMesh.position.set(b.x, 0.15, b.z);
    atcGroup.add(lblMesh);
  });

  interactiveMeshes.push({
    mesh: atcGroup,
    nameEn: 'Pt1000 ATC Temperature Sensor & NIST Color-Coded Calibration Buffers',
    nameAr: 'مسبار التعويض الحراري Pt1000 ومحاليل المعايرة القياسية NIST',
    componentId: 'ph_atc_temp_probe',
  });

  return { group, ledMaterials, interactiveMeshes };
}

// -----------------------------------------------------------------------------
// 2. PHARMACEUTICAL WATER CONDUCTIVITY, RESISTIVITY & TDS METER (CH-PH-02)
// -----------------------------------------------------------------------------
export function buildRealisticConductivityMeter(accentColor: string): PhConductivity3DAssembly {
  const group = new THREE.Group();
  const ledMaterials: THREE.MeshStandardMaterial[] = [];
  const interactiveMeshes: { mesh: THREE.Object3D; nameEn: string; nameAr: string; componentId?: string }[] = [];

  const chassisMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.26, metalness: 0.15 });
  const darkSlateMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.35, metalness: 0.35 });
  const emeraldMat = new THREE.MeshStandardMaterial({ color: 0x059669, roughness: 0.28, metalness: 0.3 });
  const titaniumMat = new THREE.MeshStandardMaterial({ color: 0xcbd5e1, roughness: 0.16, metalness: 0.94 });
  const peekMat = new THREE.MeshStandardMaterial({ color: 0xb45309, roughness: 0.4, metalness: 0.08 });
  const ptBlackMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.75, metalness: 0.65 });
  const glassMat = new THREE.MeshPhysicalMaterial({
    color: 0xd1fae5,
    transparent: true,
    opacity: 0.42,
    transmission: 0.85,
    roughness: 0.07,
    ior: 1.5,
  });

  // -------------------------------------------------------------------------
  // A. USP <645> VALIDATOR CONSOLE (cond_usp645_compliance_console)
  // -------------------------------------------------------------------------
  const consoleGroup = new THREE.Group();
  consoleGroup.position.set(-0.58, 0, 0);
  group.add(consoleGroup);

  const footGeo = new THREE.CylinderGeometry(0.05, 0.055, 0.04, 16);
  [
    [-0.42, 0.02, -0.44],
    [0.42, 0.02, -0.44],
    [-0.42, 0.02, 0.44],
    [0.42, 0.02, 0.44],
  ].forEach(([fx, fy, fz]) => {
    const foot = new THREE.Mesh(footGeo, darkSlateMat);
    foot.position.set(fx, fy, fz);
    consoleGroup.add(foot);
  });

  const rearUnit = new THREE.Mesh(new THREE.BoxGeometry(1.06, 0.40, 0.70), chassisMat);
  rearUnit.position.set(0, 0.24, -0.14);
  rearUnit.castShadow = true;
  rearUnit.receiveShadow = true;
  consoleGroup.add(rearUnit);

  const slopeDeck = new THREE.Group();
  slopeDeck.position.set(0, 0.24, 0.22);
  slopeDeck.rotation.x = 0.46;
  consoleGroup.add(slopeDeck);

  const frontBody = new THREE.Mesh(new THREE.BoxGeometry(1.04, 0.18, 0.64), chassisMat);
  frontBody.castShadow = true;
  slopeDeck.add(frontBody);

  const stripe = new THREE.Mesh(new THREE.BoxGeometry(1.05, 0.035, 0.05), emeraldMat);
  stripe.position.set(0, 0.085, 0.29);
  slopeDeck.add(stripe);

  const bezel = new THREE.Mesh(new THREE.BoxGeometry(0.86, 0.02, 0.50), darkSlateMat);
  bezel.position.set(0, 0.095, -0.02);
  slopeDeck.add(bezel);

  const condTex = createMeterScreenTexture(
    'WFI CONDUCTIVITY / TDS',
    '0.055',
    'µS/cm',
    '18.18 MΩ·cm  |  25.0 °C  |  K=0.100',
    'USP <645> STAGE 1: PASS (TC: RAW OFF)',
    'WFI • PASS',
    '#10b981'
  );
  const condScreen = new THREE.Mesh(
    new THREE.PlaneGeometry(0.80, 0.44),
    new THREE.MeshBasicMaterial({ map: condTex })
  );
  condScreen.rotation.x = -Math.PI / 2;
  condScreen.position.set(0, 0.107, -0.02);
  slopeDeck.add(condScreen);

  const statusLedMat = new THREE.MeshStandardMaterial({
    color: 0x10b981,
    emissive: 0x10b981,
    emissiveIntensity: 1.6,
  });
  ledMaterials.push(statusLedMat);
  const statusLed = new THREE.Mesh(new THREE.SphereGeometry(0.018, 12, 10), statusLedMat);
  statusLed.position.set(0.38, 0.105, 0.25);
  slopeDeck.add(statusLed);

  interactiveMeshes.push({
    mesh: consoleGroup,
    nameEn: 'USP <645> Stage 1–3 Validator & Metrology Console',
    nameAr: 'وحدة التقييم الدستوري المدمجة لمراحل USP <645>',
    componentId: 'cond_usp645_compliance_console',
  });

  // -------------------------------------------------------------------------
  // B. MULTI-FREQUENCY AC OSCILLATOR & LOCK-IN DSP HUB (cond_ac_oscillator_dsp)
  // -------------------------------------------------------------------------
  const dspHubGroup = new THREE.Group();
  group.add(dspHubGroup);

  const rfCan = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.26, 0.08), darkSlateMat);
  rfCan.position.set(-0.24, 0.30, -0.52);
  dspHubGroup.add(rfCan);

  // Two gold Mini-DIN / ISM 8-pin connectors
  [-0.34, -0.14].forEach((px) => {
    const dinRing = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.036, 0.07, 16), titaniumMat);
    dinRing.rotation.x = Math.PI / 2;
    dinRing.position.set(px, 0.30, -0.58);
    dspHubGroup.add(dinRing);
  });

  // Shielded cables to Flow Cell and 4-Pole Bench Probe
  const flowCableCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-0.34, 0.30, -0.61),
    new THREE.Vector3(-0.18, 0.48, -0.78),
    new THREE.Vector3(0.24, 1.32, -0.35),
    new THREE.Vector3(0.45, 1.18, -0.05),
  ]);
  dspHubGroup.add(
    new THREE.Mesh(
      new THREE.TubeGeometry(flowCableCurve, 12, 0.015, 6, false),
      new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.55 })
    )
  );

  const fourPoleCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-0.14, 0.30, -0.61),
    new THREE.Vector3(0.05, 0.42, -0.72),
    new THREE.Vector3(0.65, 1.24, -0.25),
    new THREE.Vector3(0.88, 1.08, 0.14),
  ]);
  dspHubGroup.add(
    new THREE.Mesh(
      new THREE.TubeGeometry(fourPoleCurve, 12, 0.014, 6, false),
      new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.55 })
    )
  );

  interactiveMeshes.push({
    mesh: dspHubGroup,
    nameEn: 'Adaptive Multi-Frequency AC Oscillator & Lock-In Phase DSP',
    nameAr: 'مولد الموجة المتناوبة ومعالج كشف الطور الرقمي (Lock-In DSP)',
    componentId: 'cond_ac_oscillator_dsp',
  });

  // -------------------------------------------------------------------------
  // C. SEALED ZERO-CO₂ WFI FLOW-THROUGH CHAMBER (cond_sealed_wfi_flow_chamber)
  // -------------------------------------------------------------------------
  const flowChamberGroup = new THREE.Group();
  group.add(flowChamberGroup);

  // Stainless steel pedestal base & clamp tower
  const chamberBase = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.08, 0.46), darkSlateMat);
  chamberBase.position.set(0.45, 0.04, -0.05);
  chamberBase.castShadow = true;
  flowChamberGroup.add(chamberBase);

  const standRod = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.96, 16), titaniumMat);
  standRod.position.set(0.28, 0.52, -0.20);
  flowChamberGroup.add(standRod);

  const clampArm = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.045, 0.06), darkSlateMat);
  clampArm.position.set(0.36, 0.58, -0.12);
  clampArm.rotation.y = -0.65;
  flowChamberGroup.add(clampArm);

  // Heavy-wall Borosilicate/316L sealed WFI chamber sleeve
  const lowerManifold = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.15, 0.12, 12), titaniumMat);
  lowerManifold.position.set(0.45, 0.28, -0.05);
  flowChamberGroup.add(lowerManifold);

  const chamberGlass = new THREE.Mesh(new THREE.CylinderGeometry(0.135, 0.135, 0.44, 12), glassMat);
  chamberGlass.position.set(0.45, 0.56, -0.05);
  flowChamberGroup.add(chamberGlass);

  const upperGland = new THREE.Mesh(new THREE.CylinderGeometry(0.145, 0.145, 0.10, 12), titaniumMat);
  upperGland.position.set(0.45, 0.83, -0.05);
  flowChamberGroup.add(upperGland);

  // PEEK sealing nut
  const peekNut = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 0.06, 6), peekMat);
  peekNut.position.set(0.45, 0.90, -0.05);
  flowChamberGroup.add(peekNut);

  // PTFE inlet/outlet lines + red/emerald sanitary stopcocks
  const inletCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0.45, 0.24, 0.09),
    new THREE.Vector3(0.45, 0.14, 0.34),
    new THREE.Vector3(0.24, 0.10, 0.42),
  ]);
  flowChamberGroup.add(
    new THREE.Mesh(
      new THREE.TubeGeometry(inletCurve, 12, 0.016, 6, false),
      new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.35 })
    )
  );
  const stopcockHandle = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.025, 0.025), emeraldMat);
  stopcockHandle.position.set(0.45, 0.24, 0.16);
  flowChamberGroup.add(stopcockHandle);

  interactiveMeshes.push({
    mesh: flowChamberGroup,
    nameEn: 'Sealed Zero-CO₂ WFI Flow-Through Chamber & Sanitary Valves',
    nameAr: 'حجرة التدفق المغلقة الخالية من الهواء لفحص المياه الصيدلانية (USP <645>)',
    componentId: 'cond_sealed_wfi_flow_chamber',
  });

  // -------------------------------------------------------------------------
  // D. 2-POLE CONCENTRIC TITANIUM WFI CELL (cond_2pole_titanium_cell)
  // -------------------------------------------------------------------------
  const tiCellGroup = new THREE.Group();
  tiCellGroup.position.set(0.45, 0, -0.05);
  group.add(tiCellGroup);

  // Outer cylindrical titanium sleeve visible inside glass flow cell
  const tiOuterSleeve = new THREE.Mesh(new THREE.CylinderGeometry(0.048, 0.048, 0.48, 12), titaniumMat);
  tiOuterSleeve.position.set(0, 0.62, 0);
  tiCellGroup.add(tiOuterSleeve);

  // Inner concentric electrode rod + PEEK spacer ring
  const peekSpacer = new THREE.Mesh(new THREE.CylinderGeometry(0.051, 0.051, 0.035, 12), peekMat);
  peekSpacer.position.set(0, 0.42, 0);
  tiCellGroup.add(peekSpacer);

  const tiCoreRod = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.56, 16), titaniumMat);
  tiCoreRod.position.set(0, 0.60, 0);
  tiCellGroup.add(tiCoreRod);

  const tiHeadCap = new THREE.Mesh(new THREE.CylinderGeometry(0.042, 0.042, 0.16, 12), emeraldMat);
  tiHeadCap.position.set(0, 1.08, 0);
  tiCellGroup.add(tiHeadCap);

  interactiveMeshes.push({
    mesh: tiCellGroup,
    nameEn: 'Concentric 2-Pole Titanium WFI Cell (K = 0.10 cm⁻¹)',
    nameAr: 'خلية التيتانيوم ثنائية الأقطاب متحدة المركز للمياه النقية',
    componentId: 'cond_2pole_titanium_cell',
  });

  // -------------------------------------------------------------------------
  // E. EMBEDDED CLASS AA Pt1000 THERMAL SENSOR (cond_pt1000_thermal_sensor)
  // -------------------------------------------------------------------------
  const pt1000Group = new THREE.Group();
  group.add(pt1000Group);

  const ptSheath = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.014, 0.46, 14), titaniumMat);
  ptSheath.position.set(0.51, 0.66, -0.05);
  pt1000Group.add(ptSheath);

  const ptCollar = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.024, 0.06, 14), darkSlateMat);
  ptCollar.position.set(0.51, 0.90, -0.05);
  pt1000Group.add(ptCollar);

  interactiveMeshes.push({
    mesh: pt1000Group,
    nameEn: 'Class AA Embedded Pt1000 RTD Temperature Transducer (±0.1 °C)',
    nameAr: 'حساس الحرارة البلاتيني المدمج فائق الدقة Pt1000 Class AA',
    componentId: 'cond_pt1000_thermal_sensor',
  });

  // -------------------------------------------------------------------------
  // F. WIDE-RANGE 4-POLE CELL & NIST KCl STANDARD STATION (cond_4pole_graphite_cell)
  // -------------------------------------------------------------------------
  const fourPoleGroup = new THREE.Group();
  group.add(fourPoleGroup);

  // Side beaker with 1413 µS/cm KCl standard
  const kclBeaker = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.15, 0.36, 12), glassMat);
  kclBeaker.position.set(0.88, 0.18, 0.14);
  fourPoleGroup.add(kclBeaker);

  const sideArm = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.03, 0.04), darkSlateMat);
  sideArm.position.set(0.68, 0.88, 0.02);
  sideArm.rotation.y = -0.35;
  fourPoleGroup.add(sideArm);

  // 4-Pole Epoxy/PEEK probe body
  const fourPoleShaft = new THREE.Mesh(
    new THREE.CylinderGeometry(0.032, 0.032, 0.72, 12),
    new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.35, metalness: 0.25 })
  );
  fourPoleShaft.position.set(0.88, 0.64, 0.14);
  fourPoleGroup.add(fourPoleShaft);

  // 4 visible Platinum-Black / Glassy Carbon sensing rings near submerged tip
  [0.22, 0.25, 0.29, 0.32].forEach((ry) => {
    const ring = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.015, 12), ptBlackMat);
    ring.position.set(0.88, ry, 0.14);
    fourPoleGroup.add(ring);
  });

  const fourPoleCap = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.10, 12), emeraldMat);
  fourPoleCap.position.set(0.88, 1.03, 0.14);
  fourPoleGroup.add(fourPoleCap);

  // Traceable 1413 µS/cm NIST KCl Bottle
  const kclBottle = new THREE.Mesh(new THREE.CylinderGeometry(0.095, 0.095, 0.30, 12), chassisMat);
  kclBottle.position.set(1.06, 0.15, -0.36);
  kclBottle.castShadow = true;
  fourPoleGroup.add(kclBottle);
  const kclCap = new THREE.Mesh(new THREE.CylinderGeometry(0.048, 0.048, 0.055, 16), emeraldMat);
  kclCap.position.set(1.06, 0.325, -0.36);
  fourPoleGroup.add(kclCap);
  const kclLbl = new THREE.Mesh(
    new THREE.CylinderGeometry(0.097, 0.097, 0.16, 12, 1, true, -0.7, 1.4),
    new THREE.MeshBasicMaterial({ map: createBottleLabelTexture('1413 µS', 'NIST KCl STD', '#059669') })
  );
  kclLbl.position.set(1.06, 0.16, -0.36);
  fourPoleGroup.add(kclLbl);

  interactiveMeshes.push({
    mesh: fourPoleGroup,
    nameEn: '4-Pole Platinized Platinum / Glassy Carbon Cell (K = 1.0 cm⁻¹)',
    nameAr: 'خلية الأقطاب الأربعة واسعة المدى (بلاتين مسوّد / كربون زجاجي)',
    componentId: 'cond_4pole_graphite_cell',
  });

  return { group, ledMaterials, interactiveMeshes };
}

// -----------------------------------------------------------------------------
// 3. ION-SELECTIVE ELECTRODE (ISE) & POTENTIOMETRIC ION ANALYZER (CH-PH-03)
// -----------------------------------------------------------------------------
export function buildRealisticIseMeter(accentColor: string): PhConductivity3DAssembly {
  const group = new THREE.Group();
  const ledMaterials: THREE.MeshStandardMaterial[] = [];
  const interactiveMeshes: { mesh: THREE.Object3D; nameEn: string; nameAr: string; componentId?: string }[] = [];

  const bodyMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.25, metalness: 0.15 });
  const darkTrimMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.35, metalness: 0.35 });
  const indigoMat = new THREE.MeshStandardMaterial({ color: 0x6366f1, roughness: 0.28, metalness: 0.28 });
  const cyanMat = new THREE.MeshStandardMaterial({ color: 0x06b6d4, roughness: 0.28, metalness: 0.25 });
  const steelMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.18, metalness: 0.92 });
  const ptfeMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.42, metalness: 0.02 });
  const crystalMat = new THREE.MeshPhysicalMaterial({
    color: 0x7c3aed,
    roughness: 0.08,
    metalness: 0.1,
    transmission: 0.35,
    ior: 1.6,
  });
  const glassMat = new THREE.MeshPhysicalMaterial({
    color: 0xe0e7ff,
    transparent: true,
    opacity: 0.44,
    transmission: 0.85,
    roughness: 0.06,
    ior: 1.5,
  });

  // -------------------------------------------------------------------------
  // A. DUAL-BNC KNOWN-ADDITION & GRAN PLOT ANALYZER (ise_gran_calibration_processor)
  // -------------------------------------------------------------------------
  const procGroup = new THREE.Group();
  procGroup.position.set(-0.62, 0, 0);
  group.add(procGroup);

  const footGeo = new THREE.CylinderGeometry(0.05, 0.055, 0.04, 16);
  [
    [-0.42, 0.02, -0.44],
    [0.42, 0.02, -0.44],
    [-0.42, 0.02, 0.44],
    [0.42, 0.02, 0.44],
  ].forEach(([fx, fy, fz]) => {
    const foot = new THREE.Mesh(footGeo, darkTrimMat);
    foot.position.set(fx, fy, fz);
    procGroup.add(foot);
  });

  const rearBox = new THREE.Mesh(new THREE.BoxGeometry(1.08, 0.44, 0.72), bodyMat);
  rearBox.position.set(0, 0.26, -0.14);
  rearBox.castShadow = true;
  rearBox.receiveShadow = true;
  procGroup.add(rearBox);

  const slopePanel = new THREE.Group();
  slopePanel.position.set(0, 0.26, 0.22);
  slopePanel.rotation.x = 0.48;
  procGroup.add(slopePanel);

  const frontHousing = new THREE.Mesh(new THREE.BoxGeometry(1.06, 0.18, 0.66), bodyMat);
  frontHousing.castShadow = true;
  slopePanel.add(frontHousing);

  const stripe = new THREE.Mesh(new THREE.BoxGeometry(1.07, 0.035, 0.05), indigoMat);
  stripe.position.set(0, 0.085, 0.30);
  slopePanel.add(stripe);

  const bezel = new THREE.Mesh(new THREE.BoxGeometry(0.88, 0.02, 0.50), darkTrimMat);
  bezel.position.set(0, 0.095, -0.02);
  slopePanel.add(bezel);

  const iseTex = createMeterScreenTexture(
    'ISE ION ANALYZER • F⁻ / Cl⁻',
    '1.000',
    'mg/L',
    '-118.4 mV  |  SLOPE: -58.9 mV/dec',
    'METHOD: KNOWN ADDITION • TISAB II (1:1)',
    'GRAN • OK',
    '#818cf8'
  );
  const iseScreen = new THREE.Mesh(
    new THREE.PlaneGeometry(0.82, 0.44),
    new THREE.MeshBasicMaterial({ map: iseTex })
  );
  iseScreen.rotation.x = -Math.PI / 2;
  iseScreen.position.set(0, 0.107, -0.02);
  slopePanel.add(iseScreen);

  const ledMat = new THREE.MeshStandardMaterial({
    color: 0x818cf8,
    emissive: 0x818cf8,
    emissiveIntensity: 1.6,
  });
  ledMaterials.push(ledMat);
  const led = new THREE.Mesh(new THREE.SphereGeometry(0.018, 12, 10), ledMat);
  led.position.set(0.38, 0.105, 0.25);
  slopePanel.add(led);

  interactiveMeshes.push({
    mesh: procGroup,
    nameEn: 'Dual-BNC Analyzer with Known-Addition & Gran Plot Engine',
    nameAr: 'محلل الإضافة القياسية ومنحنيات غران ثنائي القناة (>10¹³ Ω)',
    componentId: 'ise_gran_calibration_processor',
  });

  // -------------------------------------------------------------------------
  // B. CONSTANT-SPEED NON-HEATING MAGNETIC STIRRER (ise_tisab_magnetic_stirrer)
  // -------------------------------------------------------------------------
  const stirrerGroup = new THREE.Group();
  group.add(stirrerGroup);

  // Polypropylene non-heating magnetic stirrer housing
  const stirrerBody = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.14, 0.68), bodyMat);
  stirrerBody.position.set(0.38, 0.07, 0.02);
  stirrerBody.castShadow = true;
  stirrerBody.receiveShadow = true;
  stirrerGroup.add(stirrerBody);

  // White chemically inert top stirring pad
  const stirPad = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.26, 0.025, 12), ptfeMat);
  stirPad.position.set(0.38, 0.15, -0.02);
  stirrerGroup.add(stirPad);

  // Speed dial knob on front of stirrer (450 RPM optical tachometer lock)
  const rpmDial = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.04, 0.035, 12), indigoMat);
  rpmDial.position.set(0.56, 0.15, 0.27);
  stirrerGroup.add(rpmDial);

  // Beaker with TISAB II + Sample sitting centered on stirrer pad
  const sampleBeaker = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.21, 0.42, 12), glassMat);
  sampleBeaker.position.set(0.38, 0.375, -0.02);
  stirrerGroup.add(sampleBeaker);

  // PTFE spin bar (animated rotatingPart!)
  const spinBar = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.14, 12), ptfeMat);
  spinBar.rotation.z = Math.PI / 2;
  spinBar.position.set(0.38, 0.20, -0.02);
  stirrerGroup.add(spinBar);

  // Support rod + dual electrode clip
  const supportRod = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.96, 16), steelMat);
  supportRod.position.set(0.38, 0.56, -0.28);
  stirrerGroup.add(supportRod);

  const dualClip = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.06, 0.10), darkTrimMat);
  dualClip.position.set(0.38, 0.96, -0.06);
  stirrerGroup.add(dualClip);

  interactiveMeshes.push({
    mesh: stirrerGroup,
    nameEn: 'Constant-Speed Non-Heating Magnetic Stirrer & TISAB Stand',
    nameAr: 'محرك التحريك المغناطيسي ثابت السرعة عديم الحرارة ومنصة TISAB',
    componentId: 'ise_tisab_magnetic_stirrer',
  });

  // -------------------------------------------------------------------------
  // C. SOLID-STATE LaF3(Eu2+) FLUORIDE ISE (ise_solid_state_crystal)
  // -------------------------------------------------------------------------
  const crystalProbeGroup = new THREE.Group();
  crystalProbeGroup.position.set(0.29, 0, -0.02);
  group.add(crystalProbeGroup);

  const epoxyShaft = new THREE.Mesh(
    new THREE.CylinderGeometry(0.036, 0.036, 0.72, 12),
    new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.3, metalness: 0.2 })
  );
  epoxyShaft.position.set(0, 0.72, 0);
  crystalProbeGroup.add(epoxyShaft);

  // Distinctive flush LaF3(Eu2+) solid crystal disc at bottom tip
  const laf3Crystal = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.032, 0.035, 12), crystalMat);
  laf3Crystal.position.set(0, 0.35, 0);
  crystalProbeGroup.add(laf3Crystal);

  const iseBncCap = new THREE.Mesh(new THREE.CylinderGeometry(0.044, 0.044, 0.11, 12), indigoMat);
  iseBncCap.position.set(0, 1.12, 0);
  crystalProbeGroup.add(iseBncCap);

  // Coax cable back to Channel 1
  const c1Curve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, 1.18, 0),
    new THREE.Vector3(-0.14, 1.32, -0.26),
    new THREE.Vector3(-0.68, 0.50, -0.68),
    new THREE.Vector3(-0.88, 0.34, -0.50),
  ]);
  crystalProbeGroup.add(
    new THREE.Mesh(
      new THREE.TubeGeometry(c1Curve, 12, 0.013, 6, false),
      new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.6 })
    )
  );

  interactiveMeshes.push({
    mesh: crystalProbeGroup,
    nameEn: 'Single-Crystal LaF₃(Eu²⁺) Solid-State Fluoride Membrane ISE',
    nameAr: 'قطب البلورة الصلبة المفردة LaF₃(Eu²⁺) الانتقائي لأيون الفلوريد',
    componentId: 'ise_solid_state_crystal',
  });

  // -------------------------------------------------------------------------
  // D. INTERFERENCE-FREE DOUBLE-JUNCTION SLEEVE REF (ise_double_junction_ref)
  // -------------------------------------------------------------------------
  const sleeveRefGroup = new THREE.Group();
  sleeveRefGroup.position.set(0.47, 0, -0.02);
  group.add(sleeveRefGroup);

  const refShaft = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.70, 12), glassMat);
  refShaft.position.set(0, 0.72, 0);
  sleeveRefGroup.add(refShaft);

  // Outer 1 M KNO3 bridge electrolyte liquid visible inside sleeve
  const kno3Fill = new THREE.Mesh(
    new THREE.CylinderGeometry(0.028, 0.028, 0.45, 16),
    new THREE.MeshPhysicalMaterial({ color: 0xbae6fd, transparent: true, opacity: 0.45 })
  );
  kno3Fill.position.set(0, 0.66, 0);
  sleeveRefGroup.add(kno3Fill);

  // Movable annular PTFE sleeve junction near bottom
  const ptfeSleeve = new THREE.Mesh(new THREE.CylinderGeometry(0.039, 0.034, 0.08, 12), ptfeMat);
  ptfeSleeve.position.set(0, 0.39, 0);
  sleeveRefGroup.add(ptfeSleeve);

  // Spring flush top cap
  const refTopCap = new THREE.Mesh(new THREE.CylinderGeometry(0.044, 0.044, 0.11, 12), cyanMat);
  refTopCap.position.set(0, 1.11, 0);
  sleeveRefGroup.add(refTopCap);

  interactiveMeshes.push({
    mesh: sleeveRefGroup,
    nameEn: 'Interference-Free Double-Junction Sleeve Reference Electrode (1 M KNO₃)',
    nameAr: 'القطب المرجعي ثنائي الوصلة القابل لتخصيص الجسر الملحي (Sleeve Reference)',
    componentId: 'ise_double_junction_ref',
  });

  // -------------------------------------------------------------------------
  // E. PVC IONOPHORE CARTRIDGE PROBE + TISAB II BOTTLE (ise_polymer_liquid_membrane)
  // -------------------------------------------------------------------------
  const rackAndPvcGroup = new THREE.Group();
  group.add(rackAndPvcGroup);

  // Organized accessory probe rack to the right of the stirrer
  const rackBase = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.06, 0.48), darkTrimMat);
  rackBase.position.set(0.98, 0.03, -0.08);
  rackBase.castShadow = true;
  rackAndPvcGroup.add(rackBase);

  const rackBack = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.72, 0.44), darkTrimMat);
  rackBack.position.set(1.12, 0.39, -0.08);
  rackAndPvcGroup.add(rackBack);

  const rackTopClip = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.05, 0.44), darkTrimMat);
  rackTopClip.position.set(1.00, 0.73, -0.08);
  rackAndPvcGroup.add(rackTopClip);

  // Slot 1: Polymeric PVC Ionophore (Valinomycin K+ / Ca2+) Probe
  const pvcShaft = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.032, 0.56, 12), cyanMat);
  pvcShaft.position.set(0.98, 0.46, -0.20);
  rackAndPvcGroup.add(pvcShaft);

  const pvcPeekTip = new THREE.Mesh(
    new THREE.CylinderGeometry(0.036, 0.030, 0.11, 12),
    new THREE.MeshStandardMaterial({ color: 0xb45309, roughness: 0.35 })
  );
  pvcPeekTip.position.set(0.98, 0.16, -0.20);
  rackAndPvcGroup.add(pvcPeekTip);

  // TISAB II Reagent Bottle in front of rack
  const tisabBottle = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.32, 12), bodyMat);
  tisabBottle.position.set(0.98, 0.16, 0.36);
  tisabBottle.castShadow = true;
  rackAndPvcGroup.add(tisabBottle);
  const tisabCap = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.055, 16), indigoMat);
  tisabCap.position.set(0.98, 0.345, 0.36);
  rackAndPvcGroup.add(tisabCap);
  const tisabLbl = new THREE.Mesh(
    new THREE.CylinderGeometry(0.112, 0.112, 0.17, 12, 1, true, -0.7, 1.4),
    new THREE.MeshBasicMaterial({ map: createBottleLabelTexture('TISAB II', 'w/ CDTA pH 5.3', '#4f46e5') })
  );
  tisabLbl.position.set(0.98, 0.17, 0.36);
  rackAndPvcGroup.add(tisabLbl);

  interactiveMeshes.push({
    mesh: rackAndPvcGroup,
    nameEn: 'Ionophore-Doped PVC Membrane Cartridge (K⁺/Ca²⁺) & TISAB II Reagent',
    nameAr: 'خرطوشة الغشاء البوليمري الأيونوفوري (PVC) ومحلول TISAB II',
    componentId: 'ise_polymer_liquid_membrane',
  });

  // -------------------------------------------------------------------------
  // F. HYDROPHOBIC ePTFE GAS-SENSING PROBE (ise_gas_sensing_probe)
  // -------------------------------------------------------------------------
  const gasProbeGroup = new THREE.Group();
  group.add(gasProbeGroup);

  // Slot 2 in accessory rack: NH3 / CO2 Gas Diffusion Probe
  const gasBarrel = new THREE.Mesh(
    new THREE.CylinderGeometry(0.036, 0.036, 0.54, 12),
    new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.35, metalness: 0.3 })
  );
  gasBarrel.position.set(0.98, 0.48, 0.04);
  gasProbeGroup.add(gasBarrel);

  // White 0.2 µm hydrophobic expanded PTFE membrane cap at tip
  const eptfeCap = new THREE.Mesh(new THREE.CylinderGeometry(0.039, 0.035, 0.12, 12), ptfeMat);
  eptfeCap.position.set(0.98, 0.17, 0.04);
  gasProbeGroup.add(eptfeCap);

  const gasTopCap = new THREE.Mesh(new THREE.CylinderGeometry(0.042, 0.042, 0.08, 12), indigoMat);
  gasTopCap.position.set(0.98, 0.78, 0.04);
  gasProbeGroup.add(gasTopCap);

  interactiveMeshes.push({
    mesh: gasProbeGroup,
    nameEn: 'Hydrophobic ePTFE Gas-Sensing Diffusion Electrode (NH₃ / CO₂)',
    nameAr: 'مسبار الغازات الانتقائي ذو غشاء التيفلون الكاره للماء (NH₃ / CO₂)',
    componentId: 'ise_gas_sensing_probe',
  });

  return { group, ledMaterials, interactiveMeshes, rotatingPart: spinBar };
}

// -----------------------------------------------------------------------------
// 4. TOTAL ORGANIC CARBON (TOC) ANALYZER (CH-PH-04) - generic_toc_analyzer
// -----------------------------------------------------------------------------
export function buildRealisticTocAnalyzer(accentColor: string): PhConductivity3DAssembly {
  const group = new THREE.Group();
  const ledMaterials: THREE.MeshStandardMaterial[] = [];
  const interactiveMeshes: { mesh: THREE.Object3D; nameEn: string; nameAr: string; componentId?: string }[] = [];

  const bodyMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.24, metalness: 0.14 });
  const darkSlateMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.32, metalness: 0.38 });
  const steelMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.16, metalness: 0.92 });
  const cyanMat = new THREE.MeshStandardMaterial({ color: 0x0ea5e9, roughness: 0.28, metalness: 0.25 });
  const ptfeMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.42, metalness: 0.02 });
  const peekMat = new THREE.MeshStandardMaterial({ color: 0xb45309, roughness: 0.32, metalness: 0.12 });
  const amberGlassMat = new THREE.MeshPhysicalMaterial({
    color: 0x92400e,
    transparent: true,
    opacity: 0.72,
    roughness: 0.12,
    ior: 1.5,
    depthWrite: false,
  });
  const quartzMat = new THREE.MeshPhysicalMaterial({
    color: 0xe0f2fe,
    transparent: true,
    opacity: 0.36,
    roughness: 0.06,
    ior: 1.46,
    depthWrite: false,
  });
  const clearVialMat = new THREE.MeshPhysicalMaterial({
    color: 0xf0f9ff,
    transparent: true,
    opacity: 0.40,
    roughness: 0.05,
    ior: 1.5,
    depthWrite: false,
  });

  // -------------------------------------------------------------------------
  // A. MAIN TOWER & USP <643> CONTROLLER (toc_audit_console)
  // -------------------------------------------------------------------------
  const towerGroup = new THREE.Group();
  towerGroup.position.set(-0.22, 0, -0.06);
  group.add(towerGroup);

  const footGeo = new THREE.CylinderGeometry(0.055, 0.06, 0.04, 16);
  [
    [-0.56, 0.02, -0.44],
    [0.56, 0.02, -0.44],
    [-0.56, 0.02, 0.44],
    [0.56, 0.02, 0.44],
  ].forEach(([fx, fy, fz]) => {
    const f = new THREE.Mesh(footGeo, darkSlateMat);
    f.position.set(fx, fy, fz);
    towerGroup.add(f);
  });

  const mainCabinet = new THREE.Mesh(new THREE.BoxGeometry(1.26, 1.18, 0.96), bodyMat);
  mainCabinet.position.set(0, 0.63, 0);
  mainCabinet.castShadow = true;
  mainCabinet.receiveShadow = true;
  towerGroup.add(mainCabinet);

  // Dark recess & brushed metal top bezel
  const topCap = new THREE.Mesh(new THREE.BoxGeometry(1.28, 0.07, 0.98), darkSlateMat);
  topCap.position.set(0, 1.24, 0);
  towerGroup.add(topCap);

  const accentBar = new THREE.Mesh(new THREE.BoxGeometry(1.28, 0.045, 0.06), cyanMat);
  accentBar.position.set(0, 1.18, 0.47);
  towerGroup.add(accentBar);

  // Angled industrial 10" Capacitive Touchscreen Console
  const screenBezel = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.44, 0.06), darkSlateMat);
  screenBezel.position.set(-0.18, 0.92, 0.49);
  screenBezel.rotation.x = -0.18;
  towerGroup.add(screenBezel);

  const tocScreenTex = createMeterScreenTexture(
    'TOC ANALYZER • USP <643>',
    '18.4',
    'ppb C',
    'TC: 31.2 ppb  |  IC: 12.8 ppb',
    'SST: SUCROSE 99% • BENZOQ 98.6%',
    'WFI • PASS',
    '#38bdf8'
  );
  const tocScreen = new THREE.Mesh(
    new THREE.PlaneGeometry(0.70, 0.38),
    new THREE.MeshBasicMaterial({ map: tocScreenTex })
  );
  tocScreen.position.set(-0.18, 0.92, 0.522);
  tocScreen.rotation.x = -0.18;
  towerGroup.add(tocScreen);

  const ledMat = new THREE.MeshStandardMaterial({
    color: 0x38bdf8,
    emissive: 0x0ea5e9,
    emissiveIntensity: 1.5,
  });
  ledMaterials.push(ledMat);
  const statusLed = new THREE.Mesh(new THREE.SphereGeometry(0.022, 12, 10), ledMat);
  statusLed.position.set(0.52, 1.10, 0.49);
  towerGroup.add(statusLed);

  interactiveMeshes.push({
    mesh: towerGroup,
    nameEn: 'GLP / USP <643> SST Controller & 21 CFR Part 11 Workstation',
    nameAr: 'وحدة التحكم والتوثيق الدستوري (USP <643> & 21 CFR Part 11)',
    componentId: 'toc_audit_console',
  });

  // -------------------------------------------------------------------------
  // B. DUAL-WAVELENGTH 185/254nm UV QUARTZ SPIRAL REACTOR (toc_uv_quartz_reactor)
  // -------------------------------------------------------------------------
  const uvReactorGroup = new THREE.Group();
  uvReactorGroup.position.set(0.18, 0.80, 0.42);
  group.add(uvReactorGroup);

  const uvHousing = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.54, 0.24), darkSlateMat);
  uvHousing.castShadow = true;
  uvReactorGroup.add(uvHousing);

  // Polished aluminum reflector interior bay
  const uvWindowFrame = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.46, 0.04), steelMat);
  uvWindowFrame.position.set(0, 0, 0.11);
  uvReactorGroup.add(uvWindowFrame);

  // Central glowing 185/254 nm mercury VUV lamp core
  const uvLampMat = new THREE.MeshStandardMaterial({
    color: 0xa5f3fc,
    emissive: 0x38bdf8,
    emissiveIntensity: 2.2,
    roughness: 0.1,
  });
  ledMaterials.push(uvLampMat);
  const uvLampTube = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.028, 0.38, 16), uvLampMat);
  uvLampTube.position.set(0, 0, 0.13);
  uvReactorGroup.add(uvLampTube);

  // Helical Synthetic Fused Silica (Suprasil Quartz) spiral tubing coils
  for (let i = 0; i < 6; i++) {
    const coil = new THREE.Mesh(new THREE.TorusGeometry(0.065, 0.011, 8, 16), quartzMat);
    coil.rotation.x = Math.PI / 2 - 0.12;
    coil.position.set(0, -0.14 + i * 0.056, 0.13);
    uvReactorGroup.add(coil);
  }

  // Front protective quartz shield glass
  const uvShield = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.42, 0.02), quartzMat);
  uvShield.position.set(0, 0, 0.18);
  uvReactorGroup.add(uvShield);

  interactiveMeshes.push({
    mesh: uvReactorGroup,
    nameEn: 'Dual-Wavelength (185 / 254 nm) UV Quartz Spiral Oxidation Reactor',
    nameAr: 'مفاعل الأكسدة الحلزوني بالكوارتز ومصباح الأشعة فوق البنفسجية (185/254 nm)',
    componentId: 'toc_uv_quartz_reactor',
  });

  // -------------------------------------------------------------------------
  // C. HYDROPHOBIC PTFE MEMBRANE & DIFFERENTIAL CONDUCTIVITY BLOCK
  // -------------------------------------------------------------------------
  const memBlockGroup = new THREE.Group();
  memBlockGroup.position.set(-0.32, 0.42, 0.45);
  group.add(memBlockGroup);

  const peekBlock = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.24, 0.16), peekMat);
  peekBlock.castShadow = true;
  memBlockGroup.add(peekBlock);

  // White hydrophobic PTFE membrane gasket seam visible between PEEK halves
  const ptfeSeam = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.024, 0.17), ptfeMat);
  ptfeSeam.position.set(0, 0, 0);
  memBlockGroup.add(ptfeSeam);

  // Paired Titanium Grade 2 IC & TC concentric conductivity ports
  [-0.12, 0.12].forEach((cx) => {
    const tiCell = new THREE.Mesh(new THREE.CylinderGeometry(0.042, 0.042, 0.28, 16), steelMat);
    tiCell.position.set(cx, 0.04, 0.04);
    memBlockGroup.add(tiCell);
    const cellCap = new THREE.Mesh(new THREE.CylinderGeometry(0.046, 0.046, 0.035, 16), cyanMat);
    cellCap.position.set(cx, 0.19, 0.04);
    memBlockGroup.add(cellCap);
  });

  interactiveMeshes.push({
    mesh: memBlockGroup,
    nameEn: 'Selective Hydrophobic PTFE Membrane & Differential Conductivity Cells',
    nameAr: 'كتلة الغشاء الانتقائي PTFE وخليتا التوصيلية التفاضلية (IC / TC Block)',
    componentId: 'toc_membrane_conductivity_block',
  });

  // -------------------------------------------------------------------------
  // D. TIC ACID STRIPPER & CO2 SCRUBBER (toc_tic_sparger_chamber)
  // -------------------------------------------------------------------------
  const spargerGroup = new THREE.Group();
  spargerGroup.position.set(0.18, 0.34, 0.45);
  group.add(spargerGroup);

  const pvdfManifold = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.16, 0.14), bodyMat);
  spargerGroup.add(pvdfManifold);

  const spargeTube = new THREE.Mesh(new THREE.CylinderGeometry(0.048, 0.048, 0.28, 16), quartzMat);
  spargeTube.position.set(-0.08, 0.12, 0.04);
  spargerGroup.add(spargeTube);

  const sodaLimeCartridge = new THREE.Mesh(new THREE.CylinderGeometry(0.052, 0.052, 0.24, 16), ptfeMat);
  sodaLimeCartridge.position.set(0.09, 0.10, 0.04);
  spargerGroup.add(sodaLimeCartridge);

  interactiveMeshes.push({
    mesh: spargerGroup,
    nameEn: 'Acid-Strip Inorganic Carbon (TIC / IC) Removal & CO₂ Scrubber',
    nameAr: 'حجرة فصل الكربون غير العضوي وممتص غاز CO₂',
    componentId: 'toc_tic_sparger_chamber',
  });

  // -------------------------------------------------------------------------
  // E. ACID & PERSULFATE MICRO-DOSING MODULE (toc_reagent_dosing_module)
  // -------------------------------------------------------------------------
  const reagentGroup = new THREE.Group();
  reagentGroup.position.set(-1.08, 0, 0.10);
  group.add(reagentGroup);

  const trayBase = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.06, 0.62), darkSlateMat);
  trayBase.position.set(0, 0.03, 0);
  trayBase.castShadow = true;
  reagentGroup.add(trayBase);

  // Phosphoric Acid Bottle (H3PO4)
  const acidBottle = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.36, 12), clearVialMat);
  acidBottle.position.set(0, 0.24, -0.15);
  reagentGroup.add(acidBottle);
  const acidLiquid = new THREE.Mesh(
    new THREE.CylinderGeometry(0.098, 0.098, 0.26, 16),
    new THREE.MeshStandardMaterial({ color: 0xe0f2fe, roughness: 0.2 })
  );
  acidLiquid.position.set(0, 0.19, -0.15);
  reagentGroup.add(acidLiquid);
  const acidCap = new THREE.Mesh(new THREE.CylinderGeometry(0.048, 0.048, 0.06, 16), cyanMat);
  acidCap.position.set(0, 0.45, -0.15);
  reagentGroup.add(acidCap);
  const acidLbl = new THREE.Mesh(
    new THREE.CylinderGeometry(0.112, 0.112, 0.16, 12, 1, true, -0.7, 1.4),
    new THREE.MeshBasicMaterial({ map: createBottleLabelTexture('H₃PO₄', '6M ACIDIFIER', '#0284c7') })
  );
  acidLbl.position.set(0, 0.24, -0.15);
  reagentGroup.add(acidLbl);

  // Sodium Persulfate Oxidizer Bottle (Amber Glass Na2S2O8)
  const oxBottle = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.36, 12), amberGlassMat);
  oxBottle.position.set(0, 0.24, 0.16);
  reagentGroup.add(oxBottle);
  const oxCap = new THREE.Mesh(new THREE.CylinderGeometry(0.048, 0.048, 0.06, 16), peekMat);
  oxCap.position.set(0, 0.45, 0.16);
  reagentGroup.add(oxCap);
  const oxLbl = new THREE.Mesh(
    new THREE.CylinderGeometry(0.112, 0.112, 0.16, 12, 1, true, -0.7, 1.4),
    new THREE.MeshBasicMaterial({ map: createBottleLabelTexture('Na₂S₂O₈', '15% OXIDIZER', '#b45309') })
  );
  oxLbl.position.set(0, 0.24, 0.16);
  reagentGroup.add(oxLbl);

  // FEP transfer tubes from bottles into main TOC cabinet
  [-0.15, 0.16].forEach((bz, idx) => {
    const tubeCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 0.48, bz),
      new THREE.Vector3(0.10, 0.64, bz),
      new THREE.Vector3(0.32, 0.56, bz - 0.04 + idx * 0.02),
    ]);
    reagentGroup.add(
      new THREE.Mesh(new THREE.TubeGeometry(tubeCurve, 12, 0.011, 6, false), ptfeMat)
    );
  });

  interactiveMeshes.push({
    mesh: reagentGroup,
    nameEn: 'Acid (H₃PO₄) & Oxidizer (Na₂S₂O₈) Micro-Syringe Dosing Module',
    nameAr: 'وحدة الحقن الدقيق للكواشف (حمض الفوسفوريك وبيركبريتات الصوديوم)',
    componentId: 'toc_reagent_dosing_module',
  });

  // -------------------------------------------------------------------------
  // F. SEPTUM-PIERCING AUTOSAMPLER CAROUSEL (toc_autosampler_carousel)
  // -------------------------------------------------------------------------
  const autoGroup = new THREE.Group();
  autoGroup.position.set(0.84, 0, 0.12);
  group.add(autoGroup);

  const autoDeck = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.14, 0.78), bodyMat);
  autoDeck.position.set(0, 0.07, 0);
  autoDeck.castShadow = true;
  autoDeck.receiveShadow = true;
  autoGroup.add(autoDeck);

  // Rotating 12-position rotary vial tray (rotatingPart!)
  const carousel = new THREE.Group();
  carousel.position.set(0, 0.15, 0.04);
  autoGroup.add(carousel);

  const trayDisc = new THREE.Mesh(new THREE.CylinderGeometry(0.30, 0.30, 0.04, 12), darkSlateMat);
  carousel.add(trayDisc);

  const hubCap = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.07, 0.08, 12), cyanMat);
  hubCap.position.set(0, 0.04, 0);
  carousel.add(hubCap);

  // 12 x 40 mL Borosilicate EPA/WFI septum vials around perimeter
  for (let i = 0; i < 12; i++) {
    const ang = (i / 12) * Math.PI * 2;
    const vx = Math.cos(ang) * 0.21;
    const vz = Math.sin(ang) * 0.21;

    const vial = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.036, 0.18, 14), clearVialMat);
    vial.position.set(vx, 0.11, vz);
    carousel.add(vial);

    const waterFill = new THREE.Mesh(
      new THREE.CylinderGeometry(0.031, 0.031, 0.12, 12),
      new THREE.MeshStandardMaterial({ color: 0xbae6fd, roughness: 0.15 })
    );
    waterFill.position.set(vx, 0.085, vz);
    carousel.add(waterFill);

    const septumCap = new THREE.Mesh(new THREE.CylinderGeometry(0.038, 0.038, 0.025, 14), darkSlateMat);
    septumCap.position.set(vx, 0.21, vz);
    carousel.add(septumCap);

    const ptfeSeptum = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.008, 12), ptfeMat);
    ptfeSeptum.position.set(vx, 0.224, vz);
    carousel.add(ptfeSeptum);
  }

  // XYZ Piercing Needle Tower overhanging carousel
  const gantryPost = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.62, 16), steelMat);
  gantryPost.position.set(-0.24, 0.44, -0.26);
  autoGroup.add(gantryPost);

  const gantryArm = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.055, 0.08), darkSlateMat);
  gantryArm.position.set(-0.10, 0.72, -0.14);
  gantryArm.rotation.y = -0.55;
  autoGroup.add(gantryArm);

  const needleSleeve = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.14, 12), cyanMat);
  needleSleeve.position.set(0.0, 0.64, -0.17);
  autoGroup.add(needleSleeve);

  const pierceNeedle = new THREE.Mesh(new THREE.CylinderGeometry(0.005, 0.003, 0.24, 10), steelMat);
  pierceNeedle.position.set(0.0, 0.50, -0.17);
  autoGroup.add(pierceNeedle);

  interactiveMeshes.push({
    mesh: autoGroup,
    nameEn: 'Septum-Piercing TOC Vial Autosampler Carousel (40 mL Low-TOC Vials)',
    nameAr: 'القرص الدوار التلقائي لقوارير TOC المحكمة ضد أبخرة المخبر',
    componentId: 'toc_autosampler_carousel',
  });

  return { group, ledMaterials, interactiveMeshes, rotatingPart: carousel };
}

// -----------------------------------------------------------------------------
// 5. OPTICAL LDO & CLARK DISSOLVED OXYGEN / BOD METER (CH-PH-05)
// -----------------------------------------------------------------------------
export function buildRealisticDissolvedOxygenMeter(accentColor: string): PhConductivity3DAssembly {
  const group = new THREE.Group();
  const ledMaterials: THREE.MeshStandardMaterial[] = [];
  const interactiveMeshes: { mesh: THREE.Object3D; nameEn: string; nameAr: string; componentId?: string }[] = [];

  const bodyMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.24, metalness: 0.14 });
  const darkSlateMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.34, metalness: 0.36 });
  const tealMat = new THREE.MeshStandardMaterial({ color: 0x0d9488, roughness: 0.26, metalness: 0.22 });
  const steelMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.16, metalness: 0.92 });
  const goldMat = new THREE.MeshStandardMaterial({ color: 0xfbbf24, roughness: 0.18, metalness: 0.94 });
  const ptfeMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.42, metalness: 0.02 });
  const clearGlassMat = new THREE.MeshPhysicalMaterial({
    color: 0xe0f2fe,
    transparent: true,
    opacity: 0.38,
    roughness: 0.06,
    ior: 1.5,
    depthWrite: false,
  });
  const waterMat = new THREE.MeshPhysicalMaterial({
    color: 0x38bdf8,
    transparent: true,
    opacity: 0.34,
    roughness: 0.08,
    ior: 1.33,
    depthWrite: false,
  });

  // -------------------------------------------------------------------------
  // A. DIGITAL OLED DO / BOD5 CONTROLLER (do_digital_controller)
  // -------------------------------------------------------------------------
  const meterGroup = new THREE.Group();
  meterGroup.position.set(-0.62, 0, 0.04);
  group.add(meterGroup);

  const rearChassis = new THREE.Mesh(new THREE.BoxGeometry(1.04, 0.44, 0.72), bodyMat);
  rearChassis.position.set(0, 0.24, -0.14);
  rearChassis.castShadow = true;
  rearChassis.receiveShadow = true;
  meterGroup.add(rearChassis);

  const slopeFront = new THREE.Group();
  slopeFront.position.set(0, 0.24, 0.22);
  slopeFront.rotation.x = 0.48;
  meterGroup.add(slopeFront);

  const consoleFace = new THREE.Mesh(new THREE.BoxGeometry(1.02, 0.18, 0.64), bodyMat);
  consoleFace.castShadow = true;
  slopeFront.add(consoleFace);

  const trim = new THREE.Mesh(new THREE.BoxGeometry(1.03, 0.035, 0.05), tealMat);
  trim.position.set(0, 0.086, 0.29);
  slopeFront.add(trim);

  const bezel = new THREE.Mesh(new THREE.BoxGeometry(0.86, 0.02, 0.48), darkSlateMat);
  bezel.position.set(0, 0.095, -0.02);
  slopeFront.add(bezel);

  const doTex = createMeterScreenTexture(
    'OPTICAL LDO • BOD5 ANALYZER',
    '8.26',
    'mg/L',
    '99.4% SAT  |  TEMP: 20.0 °C',
    'BARO: 1013 hPa  |  SAL: 0.0 ppt',
    'LDO • READY',
    '#2dd4bf'
  );
  const doScreen = new THREE.Mesh(
    new THREE.PlaneGeometry(0.80, 0.42),
    new THREE.MeshBasicMaterial({ map: doTex })
  );
  doScreen.rotation.x = -Math.PI / 2;
  doScreen.position.set(0, 0.107, -0.02);
  slopeFront.add(doScreen);

  const ledMat = new THREE.MeshStandardMaterial({
    color: 0x2dd4bf,
    emissive: 0x14b8a6,
    emissiveIntensity: 1.5,
  });
  ledMaterials.push(ledMat);
  const led = new THREE.Mesh(new THREE.SphereGeometry(0.018, 12, 10), ledMat);
  led.position.set(0.38, 0.105, 0.24);
  slopeFront.add(led);

  interactiveMeshes.push({
    mesh: meterGroup,
    nameEn: 'Dual-Readout OLED DO/BOD₅ Processor & Calibration Controller',
    nameAr: 'وحدة المعالجة الرقمية وحاسبة BOD₅ التلقائية بشاشة OLED',
    componentId: 'do_digital_controller',
  });

  // -------------------------------------------------------------------------
  // B. MEMS ATMOSPHERIC BAROMETER & SALINITY MODULE (do_barometric_salinity_engine)
  // -------------------------------------------------------------------------
  const baroGroup = new THREE.Group();
  baroGroup.position.set(-0.62, 0.48, -0.26);
  group.add(baroGroup);

  const baroHousing = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.10, 0.22), darkSlateMat);
  baroGroup.add(baroHousing);

  const ventRing = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.04, 12), steelMat);
  ventRing.position.set(-0.08, 0.055, 0);
  baroGroup.add(ventRing);

  const ptfeVent = new THREE.Mesh(new THREE.CylinderGeometry(0.042, 0.042, 0.045, 16), ptfeMat);
  ptfeVent.position.set(-0.08, 0.058, 0);
  baroGroup.add(ptfeVent);

  const salPort = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.036, 0.045, 14), tealMat);
  salPort.position.set(0.09, 0.055, 0);
  baroGroup.add(salPort);

  interactiveMeshes.push({
    mesh: baroGroup,
    nameEn: 'MEMS Atmospheric Barometer & Salinity Compensation Engine',
    nameAr: 'حساس الضغط الجوي البارومتري (MEMS) ومحرك تعويض الملوحة',
    componentId: 'do_barometric_salinity_engine',
  });

  // -------------------------------------------------------------------------
  // C. COUNTERBALANCED PROBE ARM & 316L BODY (do_articulated_probe_arm)
  // -------------------------------------------------------------------------
  const armGroup = new THREE.Group();
  armGroup.position.set(0.28, 0, -0.02);
  group.add(armGroup);

  const standBase = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.06, 0.56), darkSlateMat);
  standBase.position.set(0, 0.03, 0);
  standBase.castShadow = true;
  standBase.receiveShadow = true;
  armGroup.add(standBase);

  const post = new THREE.Mesh(new THREE.CylinderGeometry(0.026, 0.03, 1.06, 16), steelMat);
  post.position.set(-0.18, 0.56, -0.18);
  armGroup.add(post);

  const springJoint = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.05, 0.07), darkSlateMat);
  springJoint.position.set(-0.04, 1.02, -0.08);
  springJoint.rotation.y = -0.52;
  armGroup.add(springJoint);

  const probeClamp = new THREE.Mesh(new THREE.CylinderGeometry(0.048, 0.048, 0.08, 16), tealMat);
  probeClamp.position.set(0.08, 0.96, 0.02);
  armGroup.add(probeClamp);

  // Seamless 316L/Titanium IP68 Probe Barrel descending into BOD bottle
  const probeBarrel = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.032, 0.58, 12), steelMat);
  probeBarrel.position.set(0.08, 0.68, 0.02);
  armGroup.add(probeBarrel);

  // Digital sensor cable back to meter rear
  const probeCable = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0.08, 1.02, 0.02),
    new THREE.Vector3(-0.16, 1.18, -0.22),
    new THREE.Vector3(-0.72, 0.42, -0.40),
  ]);
  armGroup.add(new THREE.Mesh(new THREE.TubeGeometry(probeCable, 12, 0.014, 6, false), darkSlateMat));

  interactiveMeshes.push({
    mesh: armGroup,
    nameEn: '316L / Titanium IP68 Probe Body & Counterbalanced BOD Arm',
    nameAr: 'هيكل المسبار التيتانيومي IP68 وذراع الحامل المرن لمراقبة BOD',
    componentId: 'do_articulated_probe_arm',
  });

  // -------------------------------------------------------------------------
  // D. OPTICAL LDO LUMINOPHORE CAP & 470nm EXCITATION LED (do_ldo_luminophore_cap)
  // -------------------------------------------------------------------------
  const ldoTipGroup = new THREE.Group();
  ldoTipGroup.position.set(0.36, 0.31, 0.0);
  group.add(ldoTipGroup);

  const ldoCollar = new THREE.Mesh(new THREE.CylinderGeometry(0.037, 0.037, 0.09, 12), darkSlateMat);
  ldoCollar.position.set(0, 0.045, 0);
  ldoTipGroup.add(ldoCollar);

  // Blue 470 nm LED excitation ring glowing cleanly inside tip
  const blueLedMat = new THREE.MeshStandardMaterial({
    color: 0x3b82f6,
    emissive: 0x2563eb,
    emissiveIntensity: 2.0,
  });
  ledMaterials.push(blueLedMat);
  const excRing = new THREE.Mesh(new THREE.CylinderGeometry(0.038, 0.038, 0.022, 12), blueLedMat);
  excRing.position.set(0, 0.0, 0);
  ldoTipGroup.add(excRing);

  // Red 650 nm Pt-porphyrin luminescence sensing foil at very bottom
  const lumMat = new THREE.MeshStandardMaterial({
    color: 0xf43f5e,
    emissive: 0xe11d48,
    emissiveIntensity: 1.4,
    roughness: 0.3,
  });
  ledMaterials.push(lumMat);
  const lumFoil = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.034, 0.026, 12), lumMat);
  lumFoil.position.set(0, -0.025, 0);
  ldoTipGroup.add(lumFoil);

  interactiveMeshes.push({
    mesh: ldoTipGroup,
    nameEn: 'Pt-Porphyrin Luminophore Optical LDO Cap & Dual-LED Optics',
    nameAr: 'غطاء استشعار الوميض البصري LDO (صبغة Pt-Porphyrin وعدسات 470 nm)',
    componentId: 'do_ldo_luminophore_cap',
  });

  // -------------------------------------------------------------------------
  // E. 300 mL BOROSILICATE BOD BOTTLE & TAPERED SEAL COLLAR (do_bod_bottle_taper_neck)
  // -------------------------------------------------------------------------
  const bodGroup = new THREE.Group();
  bodGroup.position.set(0.36, 0.06, 0.0);
  group.add(bodGroup);

  const bodWater = new THREE.Mesh(new THREE.CylinderGeometry(0.165, 0.165, 0.34, 12), waterMat);
  bodWater.position.set(0, 0.18, 0);
  bodGroup.add(bodWater);

  const bodBody = new THREE.Mesh(new THREE.CylinderGeometry(0.178, 0.178, 0.38, 12), clearGlassMat);
  bodBody.position.set(0, 0.19, 0);
  bodGroup.add(bodBody);

  // Tapered bottle shoulder + flared 24/40 water-seal lip
  const bodShoulder = new THREE.Mesh(new THREE.CylinderGeometry(0.062, 0.178, 0.12, 12), clearGlassMat);
  bodShoulder.position.set(0, 0.44, 0);
  bodGroup.add(bodShoulder);

  const bodNeckLip = new THREE.Mesh(new THREE.CylinderGeometry(0.088, 0.062, 0.06, 12), clearGlassMat);
  bodNeckLip.position.set(0, 0.53, 0);
  bodGroup.add(bodNeckLip);

  // Tapered PTFE self-sealing collar sitting snugly inside neck
  const taperCone = new THREE.Mesh(new THREE.CylinderGeometry(0.066, 0.044, 0.09, 12), ptfeMat);
  taperCone.position.set(0, 0.48, 0);
  bodGroup.add(taperCone);

  const bodLbl = new THREE.Mesh(
    new THREE.CylinderGeometry(0.180, 0.180, 0.14, 12, 1, true, -0.65, 1.3),
    new THREE.MeshBasicMaterial({ map: createBottleLabelTexture('BOD 300mL', 'ISO 17289 • #04', '#0d9488') })
  );
  bodLbl.position.set(0, 0.18, 0);
  bodGroup.add(bodLbl);

  interactiveMeshes.push({
    mesh: bodGroup,
    nameEn: '300 mL Borosilicate BOD Bottle & Self-Sealing Tapered Probe Collar',
    nameAr: 'قارورة BOD زجاجية (300 مل) مع طوق الإغلاق المخروطي للمسبار',
    componentId: 'do_bod_bottle_taper_neck',
  });

  // -------------------------------------------------------------------------
  // F. SECONDARY CLARK POLAROGRAPHIC CELL & HYDRATION SLEEVE (do_clark_polarographic_cell)
  // -------------------------------------------------------------------------
  const clarkGroup = new THREE.Group();
  clarkGroup.position.set(0.92, 0, 0.04);
  group.add(clarkGroup);

  const dockBase = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.07, 0.42), darkSlateMat);
  dockBase.position.set(0, 0.035, 0);
  dockBase.castShadow = true;
  clarkGroup.add(dockBase);

  // Standby hydration sleeve bottle
  const sleeve = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.075, 0.34, 12), clearGlassMat);
  sleeve.position.set(0, 0.24, 0);
  clarkGroup.add(sleeve);

  // Clark probe body inside standby sleeve
  const clarkShaft = new THREE.Mesh(
    new THREE.CylinderGeometry(0.034, 0.034, 0.56, 12),
    new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.3, metalness: 0.2 })
  );
  clarkShaft.position.set(0, 0.44, 0);
  clarkGroup.add(clarkShaft);

  // Visible Gold cathode disc & white 25 um PTFE diffusion membrane cap
  const ptfeMemCap = new THREE.Mesh(new THREE.CylinderGeometry(0.038, 0.036, 0.08, 12), ptfeMat);
  ptfeMemCap.position.set(0, 0.16, 0);
  clarkGroup.add(ptfeMemCap);

  const auCathode = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.01, 14), goldMat);
  auCathode.position.set(0, 0.118, 0);
  clarkGroup.add(auCathode);

  const clarkHeadCap = new THREE.Mesh(new THREE.CylinderGeometry(0.042, 0.042, 0.09, 12), tealMat);
  clarkHeadCap.position.set(0, 0.74, 0);
  clarkGroup.add(clarkHeadCap);

  interactiveMeshes.push({
    mesh: clarkGroup,
    nameEn: 'Secondary Clark-Type Polarographic Cell (Au/Ag) & PTFE Membrane',
    nameAr: 'مسبار كلارك القطبي الثانوي (مهبط ذهب / غشاء PTFE)',
    componentId: 'do_clark_polarographic_cell',
  });

  return { group, ledMaterials, interactiveMeshes };
}

// -----------------------------------------------------------------------------
// 6. PRECISION CIRCULATING THERMOSTATIC CALIBRATION WATER BATH 25.0 C (CH-PH-06)
// -----------------------------------------------------------------------------
export function buildRealisticThermostaticWaterBath(accentColor: string): PhConductivity3DAssembly {
  const group = new THREE.Group();
  const ledMaterials: THREE.MeshStandardMaterial[] = [];
  const interactiveMeshes: { mesh: THREE.Object3D; nameEn: string; nameAr: string; componentId?: string }[] = [];

  const jacketMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.25, metalness: 0.16 });
  const darkSlateMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.34, metalness: 0.36 });
  const steel316Mat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.16, metalness: 0.92 });
  const incoloyMat = new THREE.MeshStandardMaterial({ color: 0x94a3b8, roughness: 0.25, metalness: 0.85 });
  const cyanMat = new THREE.MeshStandardMaterial({ color: 0x0284c7, roughness: 0.26, metalness: 0.22 });
  const redSafetyMat = new THREE.MeshStandardMaterial({ color: 0xef4444, roughness: 0.3 });
  const bathWaterMat = new THREE.MeshPhysicalMaterial({
    color: 0x38bdf8,
    transparent: true,
    opacity: 0.32,
    roughness: 0.08,
    ior: 1.33,
    depthWrite: false,
  });
  const pcLidMat = new THREE.MeshPhysicalMaterial({
    color: 0xe0f2fe,
    transparent: true,
    opacity: 0.30,
    roughness: 0.06,
    ior: 1.58,
    depthWrite: false,
  });

  // -------------------------------------------------------------------------
  // A. INSULATED 316L STAINLESS TANK & SIDE DRAIN VALVE (bath_316l_tank_basin)
  // -------------------------------------------------------------------------
  const tankGroup = new THREE.Group();
  group.add(tankGroup);

  // Outer hollow rectangular tank built from walls so interior basin & water are crystal clear
  const outerBase = new THREE.Mesh(new THREE.BoxGeometry(1.76, 0.12, 1.18), jacketMat);
  outerBase.position.set(0, 0.06, 0);
  outerBase.castShadow = true;
  outerBase.receiveShadow = true;
  tankGroup.add(outerBase);

  // Outer perimeter walls (Front, Back, Left, Right)
  const frontWall = new THREE.Mesh(new THREE.BoxGeometry(1.76, 0.62, 0.09), jacketMat);
  frontWall.position.set(0, 0.43, 0.545);
  frontWall.castShadow = true;
  tankGroup.add(frontWall);

  const backWall = new THREE.Mesh(new THREE.BoxGeometry(1.76, 0.62, 0.09), jacketMat);
  backWall.position.set(0, 0.43, -0.545);
  backWall.castShadow = true;
  tankGroup.add(backWall);

  const leftWall = new THREE.Mesh(new THREE.BoxGeometry(0.10, 0.62, 1.00), jacketMat);
  leftWall.position.set(-0.83, 0.43, 0);
  leftWall.castShadow = true;
  tankGroup.add(leftWall);

  const rightWall = new THREE.Mesh(new THREE.BoxGeometry(0.10, 0.62, 1.00), jacketMat);
  rightWall.position.set(0.83, 0.43, 0);
  rightWall.castShadow = true;
  tankGroup.add(rightWall);

  // Brushed 316L inner metallic rim & floor lining
  const innerFloor = new THREE.Mesh(new THREE.BoxGeometry(1.56, 0.025, 0.98), steel316Mat);
  innerFloor.position.set(0, 0.13, 0);
  tankGroup.add(innerFloor);

  const rimTop = new THREE.Mesh(new THREE.BoxGeometry(1.80, 0.045, 0.07), steel316Mat);
  rimTop.position.set(0, 0.74, 0.555);
  tankGroup.add(rimTop);
  const rimBack = rimTop.clone();
  rimBack.position.set(0, 0.74, -0.555);
  tankGroup.add(rimBack);

  // Side 316L Drain Ball Valve
  const drainStem = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.12, 14), steel316Mat);
  drainStem.rotation.z = Math.PI / 2;
  drainStem.position.set(0.92, 0.18, 0.34);
  tankGroup.add(drainStem);
  const drainHandle = new THREE.Mesh(new THREE.BoxGeometry(0.025, 0.09, 0.022), cyanMat);
  drainHandle.position.set(0.94, 0.24, 0.34);
  tankGroup.add(drainHandle);

  // Translucent circulating bath water volume
  const waterVol = new THREE.Mesh(new THREE.BoxGeometry(1.54, 0.46, 0.96), bathWaterMat);
  waterVol.position.set(0, 0.38, 0);
  tankGroup.add(waterVol);

  interactiveMeshes.push({
    mesh: tankGroup,
    nameEn: 'Seamless Deep-Drawn AISI 316L Insulated Bath Basin & Drain Valve',
    nameAr: 'الحوض المعزول من فولاذ 316L المصقول وصمام التصريف الجانبي',
    componentId: 'bath_316l_tank_basin',
  });

  // -------------------------------------------------------------------------
  // B. INCOLOY 825 HEATER COIL & LOW-WATER FLOAT (bath_heater_coil_safety)
  // -------------------------------------------------------------------------
  const heaterGroup = new THREE.Group();
  heaterGroup.position.set(0, 0.17, 0);
  group.add(heaterGroup);

  [-0.24, 0, 0.24].forEach((hz) => {
    const coilBar = new THREE.Mesh(new THREE.CylinderGeometry(0.020, 0.020, 1.18, 16), incoloyMat);
    coilBar.rotation.z = Math.PI / 2;
    coilBar.position.set(0.10, 0, hz);
    heaterGroup.add(coilBar);
  });

  // Low-liquid safety float switch near pump bay
  const floatShaft = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, 0.28, 12), steel316Mat);
  floatShaft.position.set(-0.66, 0.14, -0.32);
  heaterGroup.add(floatShaft);
  const floatRing = new THREE.Mesh(new THREE.CylinderGeometry(0.038, 0.038, 0.045, 16), redSafetyMat);
  floatRing.position.set(-0.66, 0.22, -0.32);
  heaterGroup.add(floatRing);

  interactiveMeshes.push({
    mesh: heaterGroup,
    nameEn: 'Incoloy 825 Tubular Heater Coil & Low-Level Safety Float',
    nameAr: 'سخان أنبوبي من سبيكة Incoloy 825 وعوامة الحماية من الجفاف',
    componentId: 'bath_heater_coil_safety',
  });

  // -------------------------------------------------------------------------
  // C. PERFORATED 316L TRAY & SUBMERGED NIST BUFFER BOTTLES (bath_perforated_tray_buffers)
  // -------------------------------------------------------------------------
  const trayGroup = new THREE.Group();
  trayGroup.position.set(0.24, 0.24, 0);
  group.add(trayGroup);

  const perfPlate = new THREE.Mesh(new THREE.BoxGeometry(1.02, 0.02, 0.88), steel316Mat);
  trayGroup.add(perfPlate);

  // Dark perforation dot pattern visual indicators on stainless tray
  const holeMat = new THREE.MeshBasicMaterial({ color: 0x1e293b });
  for (let hx = -0.38; hx <= 0.38; hx += 0.19) {
    for (let hz = -0.30; hz <= 0.30; hz += 0.20) {
      const hole = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.022, 10), holeMat);
      hole.position.set(hx, 0.002, hz);
      trayGroup.add(hole);
    }
  }

  // 3 Submerged NIST Calibration Buffer & KCl Standard Bottles inside stainless spring clips
  const bufferSpecs = [
    { label: 'pH 4.01', sub: 'NIST 25.00°C', hex: '#ef4444', col: 0xef4444, bx: -0.26, bz: 0.14 },
    { label: 'pH 7.00', sub: 'NIST 25.00°C', hex: '#f59e0b', col: 0xf59e0b, bx: 0.04, bz: -0.14 },
    { label: '1413 µS', sub: 'NIST KCl 25°C', hex: '#10b981', col: 0x10b981, bx: 0.28, bz: 0.14 },
  ];
  bufferSpecs.forEach((b) => {
    const clipRing = new THREE.Mesh(new THREE.TorusGeometry(0.115, 0.010, 8, 16), steel316Mat);
    clipRing.rotation.x = Math.PI / 2;
    clipRing.position.set(b.bx, 0.18, b.bz);
    trayGroup.add(clipRing);

    const flask = new THREE.Mesh(
      new THREE.CylinderGeometry(0.105, 0.105, 0.44, 12),
      new THREE.MeshStandardMaterial({ color: 0xf1f5f9, roughness: 0.28 })
    );
    flask.position.set(b.bx, 0.23, b.bz);
    trayGroup.add(flask);

    const cap = new THREE.Mesh(
      new THREE.CylinderGeometry(0.052, 0.052, 0.06, 16),
      new THREE.MeshStandardMaterial({ color: b.col, roughness: 0.3 })
    );
    cap.position.set(b.bx, 0.48, b.bz);
    trayGroup.add(cap);

    const lbl = new THREE.Mesh(
      new THREE.CylinderGeometry(0.107, 0.107, 0.16, 12, 1, true, -0.7, 1.4),
      new THREE.MeshBasicMaterial({ map: createBottleLabelTexture(b.label, b.sub, b.hex) })
    );
    lbl.position.set(b.bx, 0.36, b.bz);
    trayGroup.add(lbl);
  });

  interactiveMeshes.push({
    mesh: trayGroup,
    nameEn: 'Submerged 316L Perforated Tray & NIST Buffer / KCl Flask Rack',
    nameAr: 'الصينية المثقبة المغمورة وحامل قوارير البفرات ومحاليل KCl القياسية',
    componentId: 'bath_perforated_tray_buffers',
  });

  // -------------------------------------------------------------------------
  // D. TOP PID IMMERSION CIRCULATOR HEAD & IMPELLER (bath_pid_circulator_head)
  // -------------------------------------------------------------------------
  const circGroup = new THREE.Group();
  circGroup.position.set(-0.56, 0.76, 0);
  group.add(circGroup);

  const bridgePlate = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.06, 1.08), steel316Mat);
  bridgePlate.castShadow = true;
  circGroup.add(bridgePlate);

  const pidTower = new THREE.Mesh(new THREE.BoxGeometry(0.40, 0.46, 0.56), darkSlateMat);
  pidTower.position.set(0, 0.26, -0.10);
  pidTower.castShadow = true;
  circGroup.add(pidTower);

  // Angled PID display bezel on front of circulator head
  const pidFace = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.32, 0.06), darkSlateMat);
  pidFace.position.set(0, 0.30, 0.20);
  pidFace.rotation.x = -0.22;
  circGroup.add(pidFace);

  const bathTex = createMeterScreenTexture(
    'CIRCULATOR • DIN 12876',
    '25.00',
    '°C',
    'SETPOINT: 25.00 °C  |  ±0.02 °C',
    'PUMP: 12 L/min  |  LIMIT: 45 °C',
    'STABLE • OK',
    '#38bdf8'
  );
  const pidScreen = new THREE.Mesh(
    new THREE.PlaneGeometry(0.32, 0.26),
    new THREE.MeshBasicMaterial({ map: bathTex })
  );
  pidScreen.position.set(0, 0.30, 0.232);
  pidScreen.rotation.x = -0.22;
  circGroup.add(pidScreen);

  const ledMat = new THREE.MeshStandardMaterial({
    color: 0x38bdf8,
    emissive: 0x0ea5e9,
    emissiveIntensity: 1.5,
  });
  ledMaterials.push(ledMat);
  const pidLed = new THREE.Mesh(new THREE.SphereGeometry(0.018, 12, 10), ledMat);
  pidLed.position.set(0.14, 0.46, 0.16);
  circGroup.add(pidLed);

  // Submerged pump shaft + PPS centrifugal impeller (rotatingPart!)
  const pumpShaft = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.54, 14), steel316Mat);
  pumpShaft.position.set(0, -0.28, -0.04);
  circGroup.add(pumpShaft);

  const impeller = new THREE.Group();
  impeller.position.set(0, -0.52, -0.04);
  const impHub = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.04, 16), darkSlateMat);
  impeller.add(impHub);
  for (let b = 0; b < 4; b++) {
    const blade = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.032, 0.012), cyanMat);
    blade.rotation.y = (b * Math.PI) / 2;
    impeller.add(blade);
  }
  circGroup.add(impeller);

  interactiveMeshes.push({
    mesh: circGroup,
    nameEn: 'PID Digital Immersion Circulator Head & Centrifugal Impeller',
    nameAr: 'رأس التدوير الحراري الرقمي (PID Circulator) والمروحة الطاردة',
    componentId: 'bath_pid_circulator_head',
  });

  // -------------------------------------------------------------------------
  // E. DUPLEX CLASS AA PT100 IMMERSION PROBES (bath_duplex_pt100_probe)
  // -------------------------------------------------------------------------
  const pt100Group = new THREE.Group();
  pt100Group.position.set(-0.38, 0.52, 0.24);
  group.add(pt100Group);

  [-0.04, 0.04].forEach((px, idx) => {
    const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.011, 0.011, 0.44, 12), steel316Mat);
    stem.position.set(px, 0, 0);
    pt100Group.add(stem);
    const topRing = new THREE.Mesh(
      new THREE.CylinderGeometry(0.016, 0.016, 0.04, 12),
      idx === 0 ? cyanMat : redSafetyMat
    );
    topRing.position.set(px, 0.22, 0);
    pt100Group.add(topRing);
  });

  interactiveMeshes.push({
    mesh: pt100Group,
    nameEn: 'Duplex Class AA Pt100 Immersion Probe & Independent Safety Stem',
    nameAr: 'مسبار الحرارة المزدوج Pt100 Class AA ومجس الأمان المستقل',
    componentId: 'bath_duplex_pt100_probe',
  });

  // -------------------------------------------------------------------------
  // F. HINGED SLOPED POLYCARBONATE GABLE LID (bath_gable_polycarbonate_lid)
  // -------------------------------------------------------------------------
  const lidGroup = new THREE.Group();
  // Pivot on back stainless hinge, tilted open ~34 degrees so flasks & circulator are clearly showcased
  lidGroup.position.set(0.24, 0.76, -0.52);
  lidGroup.rotation.x = -0.58;
  group.add(lidGroup);

  const pianoHinge = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 1.06, 14), steel316Mat);
  pianoHinge.rotation.z = Math.PI / 2;
  lidGroup.add(pianoHinge);

  // Two angled gable polycarbonate roof panels
  const panelFront = new THREE.Mesh(new THREE.BoxGeometry(1.06, 0.018, 0.56), pcLidMat);
  panelFront.position.set(0, 0.09, 0.78);
  panelFront.rotation.x = 0.24;
  lidGroup.add(panelFront);

  const panelBack = new THREE.Mesh(new THREE.BoxGeometry(1.06, 0.018, 0.56), pcLidMat);
  panelBack.position.set(0, 0.09, 0.28);
  panelBack.rotation.x = -0.24;
  lidGroup.add(panelBack);

  const ridgeBar = new THREE.Mesh(new THREE.BoxGeometry(1.07, 0.032, 0.04), steel316Mat);
  ridgeBar.position.set(0, 0.16, 0.53);
  lidGroup.add(ridgeBar);

  const lidHandle = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.016, 0.26, 12), cyanMat);
  lidHandle.rotation.z = Math.PI / 2;
  lidHandle.position.set(0, 0.07, 1.02);
  lidGroup.add(lidHandle);

  interactiveMeshes.push({
    mesh: lidGroup,
    nameEn: 'Hinged Sloped Polycarbonate Gable Condensation Lid',
    nameAr: 'الغطاء الهرمي الشفاف المفصلي المانع للتقطير (Gable Lid)',
    componentId: 'bath_gable_polycarbonate_lid',
  });

  return { group, ledMaterials, interactiveMeshes, rotatingPart: impeller };
}

