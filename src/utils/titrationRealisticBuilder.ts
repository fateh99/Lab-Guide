// Photorealistic Procedural 3D Assemblies for Titration & Volumetric Analysis Instruments:
// 1. Karl Fischer Moisture Titrator (CH-TIT-01) - generic_karl_fischer_titrator
// 2. Karl Fischer Headspace Oven Autosampler (CH-TIT-02) - generic_kf_oven
// 3. Automated Potentiometric Titrator (CH-TIT-03) - generic_potentiometric_titrator
// 4. Automated Photometric / Turbidimetric Titrator (CH-TIT-04) - generic_photometric_titrator
// 5. Automated Conductometric Titrator (CH-TIT-05) - generic_conductometric_titrator
// 6. High-Precision Digital Electronic Burette (CH-TIT-06) - generic_digital_burette
import * as THREE from 'three';
import { SamplePrep3DAssembly } from './samplePrepRealisticBuilder';

// -----------------------------------------------------------------------------
// 1. KARL FISCHER MOISTURE TITRATOR (جهاز معايرة كارل فيشر الحجمي والكولومتري)
// -----------------------------------------------------------------------------
export function buildRealisticKarlFischer(accentColor: string): SamplePrep3DAssembly {
  const group = new THREE.Group();
  const ledMaterials: THREE.MeshStandardMaterial[] = [];
  const interactiveMeshes: { mesh: THREE.Object3D; nameEn: string; nameAr: string; componentId?: string }[] = [];

  const mainHousingMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.25, metalness: 0.2 });
  const standMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.35, metalness: 0.4 });
  const glassMat = new THREE.MeshPhysicalMaterial({
    color: 0xbae6fd,
    transparent: true,
    opacity: 0.45,
    transmission: 0.88,
    roughness: 0.08,
    ior: 1.5,
  });
  const amberLiquidMat = new THREE.MeshStandardMaterial({ color: 0x92400e, roughness: 0.2, metalness: 0.1 });
  const silicaGelMat = new THREE.MeshPhysicalMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.85, roughness: 0.4 });
  const ptMetalMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, metalness: 0.95, roughness: 0.1 });

  // Main Instrument Console Base
  const baseConsole = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.9, 1.2), mainHousingMat);
  baseConsole.position.set(-0.4, 0.45, 0);
  baseConsole.castShadow = true;
  group.add(baseConsole);
  interactiveMeshes.push({ mesh: baseConsole, nameEn: 'Control Console & Microprocessor', nameAr: 'الوحدة المركزية والمعالج الميكروي', componentId: 'kf_control_unit' });

  // High-Resolution Touchscreen (Color graphic UI)
  const screenBezel = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.52, 0.04), standMat);
  screenBezel.position.set(-0.4, 0.52, 0.61);
  screenBezel.rotation.x = -0.15;
  group.add(screenBezel);

  const displayScreen = new THREE.Mesh(new THREE.PlaneGeometry(0.64, 0.46), new THREE.MeshBasicMaterial({ color: 0x0284c7 }));
  displayScreen.position.set(-0.4, 0.52, 0.635);
  displayScreen.rotation.x = -0.15;
  group.add(displayScreen);

  // Precision Glass Burette Syringe Module atop console
  const buretteMount = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 0.15, 12), standMat);
  buretteMount.position.set(-0.65, 0.98, -0.2);
  group.add(buretteMount);

  const glassBuretteCylinder = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 0.75, 12), glassMat);
  glassBuretteCylinder.position.set(-0.65, 1.42, -0.2);
  group.add(glassBuretteCylinder);
  interactiveMeshes.push({ mesh: glassBuretteCylinder, nameEn: 'Precision Piston Burette (20 mL)', nameAr: 'أسطوانة السحاحة المكبسية الزجاجية', componentId: 'kf_burette_cylinder' });

  // Motorized Titration Stand (Right side)
  const titStand = new THREE.Mesh(new THREE.BoxGeometry(0.85, 0.18, 0.9), standMat);
  titStand.position.set(0.65, 0.09, 0);
  titStand.castShadow = true;
  group.add(titStand);
  interactiveMeshes.push({ mesh: titStand, nameEn: 'Integrated Magnetic Stirrer Stand', nameAr: 'حامل المعايرة وقاعدة المحرك المغناطيسي', componentId: 'kf_magnetic_stirrer' });

  // Hermetic Glass Titration Vessel
  const glassVessel = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.22, 0.55, 12), glassMat);
  glassVessel.position.set(0.65, 0.46, 0);
  glassVessel.castShadow = true;
  group.add(glassVessel);
  interactiveMeshes.push({ mesh: glassVessel, nameEn: 'Hermetically Sealed Glass Titration Vessel', nameAr: 'خلية المعايرة الزجاجية المحكمة', componentId: 'kf_titration_cell' });

  // Reagent inside vessel
  const reagentFluid = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.21, 0.28, 12), amberLiquidMat);
  reagentFluid.position.set(0.65, 0.33, 0);
  group.add(reagentFluid);

  // Stirring bar inside cell (PTFE flea)
  const stirrerFlea = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.12, 12), new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.1 }));
  stirrerFlea.rotation.z = Math.PI / 2;
  stirrerFlea.position.set(0.65, 0.21, 0);
  group.add(stirrerFlea);

  // Double Platinum Pin Sensing Electrode (DM143-SC)
  const electrodeStem = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.65, 16), glassMat);
  electrodeStem.position.set(0.58, 0.68, 0.08);
  group.add(electrodeStem);

  const ptPin1 = new THREE.Mesh(new THREE.CylinderGeometry(0.005, 0.005, 0.08, 8), ptMetalMat);
  ptPin1.position.set(0.57, 0.32, 0.08);
  group.add(ptPin1);

  const ptPin2 = new THREE.Mesh(new THREE.CylinderGeometry(0.005, 0.005, 0.08, 8), ptMetalMat);
  ptPin2.position.set(0.59, 0.32, 0.08);
  group.add(ptPin2);
  interactiveMeshes.push({ mesh: electrodeStem, nameEn: 'Double Platinum Pin Indicator Electrode', nameAr: 'إلكترود الدبابيس البلاتينية المزدوجة', componentId: 'kf_indicator_electrode' });

  // Desiccant Drying Tube (Silica Gel + Molecular Sieve)
  const dryingTubeBody = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.42, 12), glassMat);
  dryingTubeBody.position.set(0.74, 0.82, -0.12);
  group.add(dryingTubeBody);

  const silicaBeads = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.34, 12), silicaGelMat);
  silicaBeads.position.set(0.74, 0.82, -0.12);
  group.add(silicaBeads);
  interactiveMeshes.push({ mesh: dryingTubeBody, nameEn: 'Moisture Trap Desiccant Drying Tube', nameAr: 'أنبوب التجفيف ومصيدة الرطوبة بالسيليكا جيل', componentId: 'kf_drying_tube' });

  // Solvent Manager Peristaltic Pump module in rear
  const pumpModule = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.4, 0.3), standMat);
  pumpModule.position.set(0.65, 0.35, -0.6);
  group.add(pumpModule);
  interactiveMeshes.push({ mesh: pumpModule, nameEn: 'Automated Solvent Manager Pump', nameAr: 'مضخة تفريغ وتبديل المذيبات الأوتوماتيكية', componentId: 'kf_solvent_manager' });

  return { group, ledMaterials, interactiveMeshes, rotatingPart: stirrerFlea };
}

// -----------------------------------------------------------------------------
// 2. KARL FISCHER HEADSPACE OVEN (فرن تبخير عينات كارل فيشر الحراري)
// -----------------------------------------------------------------------------
export function buildRealisticKfOven(accentColor: string): SamplePrep3DAssembly {
  const group = new THREE.Group();
  const ledMaterials: THREE.MeshStandardMaterial[] = [];
  const interactiveMeshes: { mesh: THREE.Object3D; nameEn: string; nameAr: string; componentId?: string }[] = [];

  const mainHousingMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.35, metalness: 0.35 });
  const alumMat = new THREE.MeshStandardMaterial({ color: 0xd97706, roughness: 0.3, metalness: 0.6 });
  const steelMat = new THREE.MeshStandardMaterial({ color: 0x94a3b8, roughness: 0.2, metalness: 0.85 });
  const vialGlassMat = new THREE.MeshPhysicalMaterial({ color: 0xdbeafe, transparent: true, opacity: 0.65, transmission: 0.85, roughness: 0.1 });

  // Main Oven Enclosure
  const ovenBody = new THREE.Mesh(new THREE.BoxGeometry(1.6, 1.0, 1.3), mainHousingMat);
  ovenBody.position.set(0, 0.5, 0);
  ovenBody.castShadow = true;
  group.add(ovenBody);
  interactiveMeshes.push({ mesh: ovenBody, nameEn: 'Heavy Industrial Thermal Enclosure', nameAr: 'الهيكل الحراري العازل للفرن', componentId: 'kfo_enclosure' });

  // High-Temperature Cylindrical Heating Oven Block
  const ovenCore = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, 0.45, 12), alumMat);
  ovenCore.position.set(-0.45, 1.15, 0.1);
  group.add(ovenCore);
  interactiveMeshes.push({ mesh: ovenCore, nameEn: 'Cylindrical Aluminium Heating Oven (300°C)', nameAr: 'فرن التسخين الحراري عالي الدقة (حتى 300 مئوية)', componentId: 'kfo_heating_block' });

  // Dual-Needle Pneumatic Piercing Assembly atop Oven
  const needleArm = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.35, 0.18), steelMat);
  needleArm.position.set(-0.45, 1.5, 0.1);
  group.add(needleArm);

  const needle = new THREE.Mesh(new THREE.CylinderGeometry(0.01, 0.01, 0.28, 12), steelMat);
  needle.position.set(-0.45, 1.25, 0.1);
  group.add(needle);
  interactiveMeshes.push({ mesh: needleArm, nameEn: 'Pneumatic Dual-Needle Vial Piercer', nameAr: 'ذراع وخز الأغطية الهوائي بالإبرة الثنائية', componentId: 'kfo_needle_manifold' });

  // Heated Transfer Line Tube (PTFE in Stainless Steel flexible jacket)
  const transferLine = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.7, 16), new THREE.MeshStandardMaterial({ color: 0xf59e0b, metalness: 0.5, roughness: 0.3 }));
  transferLine.rotation.z = Math.PI / 3;
  transferLine.position.set(-0.15, 1.3, -0.2);
  group.add(transferLine);
  interactiveMeshes.push({ mesh: transferLine, nameEn: 'Heated Gas Transfer Line (140°C)', nameAr: 'أنبوب نقل الغاز الحراري المسخن المانع للتكثف', componentId: 'kfo_transfer_line' });

  // Rotary Autosampler Vial Carousel Plate
  const carouselDisc = new THREE.Mesh(new THREE.CylinderGeometry(0.48, 0.48, 0.06, 12), steelMat);
  carouselDisc.position.set(0.42, 1.05, 0.05);
  group.add(carouselDisc);
  interactiveMeshes.push({ mesh: carouselDisc, nameEn: 'Rotary Headspace Vial Carousel (32 Positions)', nameAr: 'قرص مبدل العينات الدوار (32 موقعاً)', componentId: 'kfo_carousel' });

  // 12 Vials around carousel
  for (let i = 0; i < 12; i++) {
    const ang = (i / 12) * Math.PI * 2;
    const vx = 0.42 + Math.cos(ang) * 0.36;
    const vz = 0.05 + Math.sin(ang) * 0.36;
    const vial = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.18, 16), vialGlassMat);
    vial.position.set(vx, 1.18, vz);
    group.add(vial);

    // Crimp cap
    const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.048, 0.048, 0.03, 16), alumMat);
    cap.position.set(vx, 1.28, vz);
    group.add(cap);
  }

  // Carrier Gas Mass Flow Controller & Digital Screen
  const gasScreen = new THREE.Mesh(new THREE.PlaneGeometry(0.38, 0.22), new THREE.MeshBasicMaterial({ color: 0x10b981 }));
  gasScreen.position.set(0, 0.58, 0.655);
  group.add(gasScreen);
  interactiveMeshes.push({ mesh: gasScreen, nameEn: 'Electronic Carrier Gas Mass Flow Controller', nameAr: 'منظم التدفق الكتلي لغاز النيتروجين الخامل', componentId: 'kfo_mass_flow_controller' });

  return { group, ledMaterials, interactiveMeshes, rotatingPart: carouselDisc };
}

// -----------------------------------------------------------------------------
// 3. AUTOMATED POTENTIOMETRIC TITRATOR (أجهزة المعايرة الجهدية الآلية)
// -----------------------------------------------------------------------------
export function buildRealisticPotentiometricTitrator(accentColor: string): SamplePrep3DAssembly {
  const group = new THREE.Group();
  const ledMaterials: THREE.MeshStandardMaterial[] = [];
  const interactiveMeshes: { mesh: THREE.Object3D; nameEn: string; nameAr: string; componentId?: string }[] = [];

  const baseMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.22, metalness: 0.15 });
  const darkMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.35, metalness: 0.3 });
  const glassMat = new THREE.MeshPhysicalMaterial({ color: 0xdbeafe, transparent: true, opacity: 0.5, transmission: 0.85, roughness: 0.1 });
  const ptGlassMat = new THREE.MeshStandardMaterial({ color: 0x0284c7, roughness: 0.1, metalness: 0.5 });

  // Main Titrator Chassis
  const mainChassis = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.85, 1.25), baseMat);
  mainChassis.position.set(-0.35, 0.42, 0);
  mainChassis.castShadow = true;
  group.add(mainChassis);
  interactiveMeshes.push({ mesh: mainChassis, nameEn: 'Potentiometric Analytical Base Unit', nameAr: 'الوحدة المركزية لجهاز المعايرة الجهدية', componentId: 'pt_main_chassis' });

  // High-Resolution Tilting Touchscreen UI
  const screenPanel = new THREE.Mesh(new THREE.BoxGeometry(0.8, 0.58, 0.05), darkMat);
  screenPanel.position.set(-0.35, 0.55, 0.64);
  screenPanel.rotation.x = -0.2;
  group.add(screenPanel);

  const screenDisp = new THREE.Mesh(new THREE.PlaneGeometry(0.74, 0.52), new THREE.MeshBasicMaterial({ color: 0x0ea5e9 }));
  screenDisp.position.set(-0.35, 0.55, 0.67);
  screenDisp.rotation.x = -0.2;
  group.add(screenDisp);

  // Dual Piston Drive Burette Modules (Left Side)
  for (let i = 0; i < 2; i++) {
    const xPos = -0.75 + i * 0.32;
    const bTower = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.8, 12), glassMat);
    bTower.position.set(xPos, 1.25, -0.25);
    group.add(bTower);

    const bCap = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 0.1, 12), darkMat);
    bCap.position.set(xPos, 1.7, -0.25);
    group.add(bCap);

    interactiveMeshes.push({
      mesh: bTower,
      nameEn: `High-Resolution 20,000-Step Piston Burette ${i + 1}`,
      nameAr: `سحاحة مكبسية دقيقة بدقة 20,000 خطوة رقم ${i + 1}`,
      componentId: i === 0 ? 'pt_burette_drive' : 'pt_burette_drive',
    });
  }

  // Titration Stand & Beaker (Right Side)
  const standBase = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.16, 0.95), darkMat);
  standBase.position.set(0.7, 0.08, 0);
  standBase.castShadow = true;
  group.add(standBase);

  // Rod and Articulated Electrode Arm
  const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 1.2, 16), new THREE.MeshStandardMaterial({ color: 0x94a3b8, metalness: 0.9, roughness: 0.2 }));
  rod.position.set(0.95, 0.68, -0.3);
  group.add(rod);

  const armClamp = new THREE.Mesh(new THREE.BoxGeometry(0.35, 0.06, 0.12), darkMat);
  armClamp.position.set(0.7, 0.88, -0.1);
  group.add(armClamp);

  // Glass Beaker with Sample
  const beaker = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.22, 0.52, 12), glassMat);
  beaker.position.set(0.68, 0.44, 0);
  group.add(beaker);
  interactiveMeshes.push({ mesh: beaker, nameEn: 'Titration Beaker & Reaction Vessel', nameAr: 'بيشر المعايرة ووعاء التفاعل التحليلي', componentId: 'pt_beaker' });

  // pH Glass Combination Electrode (DGi115-SC)
  const phElectrode = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.68, 16), ptGlassMat);
  phElectrode.position.set(0.64, 0.65, 0.02);
  group.add(phElectrode);
  interactiveMeshes.push({ mesh: phElectrode, nameEn: 'Precision Combination pH Glass Electrode', nameAr: 'إلكترود الأس الهيدروجيني pH الزجاجي المشترك', componentId: 'pt_ph_sensor' });

  // High-Impedance Differential Pre-Amplifier Module
  const preAmp = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.12, 0.15), darkMat);
  preAmp.position.set(0.85, 0.88, -0.15);
  group.add(preAmp);
  interactiveMeshes.push({ mesh: preAmp, nameEn: 'High-Impedance Sensor Input Board', nameAr: 'لوحة مكبر الإشارة الجهدية عالية المقاومة (>10¹² Ω)', componentId: 'pt_preamp_board' });

  return { group, ledMaterials, interactiveMeshes };
}

// -----------------------------------------------------------------------------
// 4. AUTOMATED PHOTOMETRIC TITRATOR (محطة المعايرة اللونية البصرية الآلية)
// -----------------------------------------------------------------------------
export function buildRealisticPhotometricTitrator(accentColor: string): SamplePrep3DAssembly {
  const group = new THREE.Group();
  const ledMaterials: THREE.MeshStandardMaterial[] = [];
  const interactiveMeshes: { mesh: THREE.Object3D; nameEn: string; nameAr: string; componentId?: string }[] = [];

  const chassisMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.35, metalness: 0.4 });
  const standMat = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.3, metalness: 0.3 });
  const glassMat = new THREE.MeshPhysicalMaterial({ color: 0xc7d2fe, transparent: true, opacity: 0.5, transmission: 0.85, roughness: 0.1 });
  const optSensorMat = new THREE.MeshStandardMaterial({ color: 0x4f46e5, roughness: 0.15, metalness: 0.85 });

  // Main Instrument Chassis
  const mainChassis = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.82, 1.2), chassisMat);
  mainChassis.position.set(-0.35, 0.41, 0);
  mainChassis.castShadow = true;
  group.add(mainChassis);
  interactiveMeshes.push({ mesh: mainChassis, nameEn: 'Photometric Signal Processing Workstation', nameAr: 'محطة معالجة الإشارة الضوئية والبصرية', componentId: 'phm_main_chassis' });

  // Digital Display Screen
  const dispScreen = new THREE.Mesh(new THREE.PlaneGeometry(0.65, 0.45), new THREE.MeshBasicMaterial({ color: 0x6366f1 }));
  dispScreen.position.set(-0.35, 0.52, 0.605);
  group.add(dispScreen);

  // Titration Stand & Beaker
  const titStand = new THREE.Mesh(new THREE.BoxGeometry(0.85, 0.16, 0.9), standMat);
  titStand.position.set(0.65, 0.08, 0);
  titStand.castShadow = true;
  group.add(titStand);

  const beaker = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.22, 0.5, 12), glassMat);
  beaker.position.set(0.65, 0.43, 0);
  group.add(beaker);

  // Multi-Wavelength Photometric Sensor Probe (DP5 Phototrode)
  const probeRod = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.72, 12), optSensorMat);
  probeRod.position.set(0.65, 0.68, 0.04);
  group.add(probeRod);

  // Optical Mirrored Measuring Gap Tip
  const mirrorTip = new THREE.Mesh(new THREE.CylinderGeometry(0.034, 0.034, 0.08, 12), new THREE.MeshStandardMaterial({ color: 0xffffff, metalness: 0.98, roughness: 0.02 }));
  mirrorTip.position.set(0.65, 0.28, 0.04);
  group.add(mirrorTip);
  interactiveMeshes.push({ mesh: probeRod, nameEn: 'Multi-Wavelength Solid-State Phototrode (520-660nm)', nameAr: 'المسبار الضوئي متعدد الأطوال الموجية مع عاكس النفاذية', componentId: 'phm_phototrode' });

  // Fiber Optic Cable Assembly
  const fiberCable = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 0.65, 12), new THREE.MeshStandardMaterial({ color: 0x818cf8, metalness: 0.5, roughness: 0.3 }));
  fiberCable.position.set(0.35, 0.85, -0.05);
  fiberCable.rotation.z = Math.PI / 4;
  group.add(fiberCable);
  interactiveMeshes.push({ mesh: fiberCable, nameEn: 'Precision Fiber Optic Light Guide', nameAr: 'كابل الألياف الضوئية الموجه لحزم الضوء النقية', componentId: 'phm_fiber_optics' });

  return { group, ledMaterials, interactiveMeshes };
}

// -----------------------------------------------------------------------------
// 5. AUTOMATED CONDUCTOMETRIC TITRATOR (جهاز المعايرة بالناقلية الكهربائية الآلي)
// -----------------------------------------------------------------------------
export function buildRealisticConductometricTitrator(accentColor: string): SamplePrep3DAssembly {
  const group = new THREE.Group();
  const ledMaterials: THREE.MeshStandardMaterial[] = [];
  const interactiveMeshes: { mesh: THREE.Object3D; nameEn: string; nameAr: string; componentId?: string }[] = [];

  const housingMat = new THREE.MeshStandardMaterial({ color: 0xf1f5f9, roughness: 0.25, metalness: 0.2 });
  const standMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.35, metalness: 0.3 });
  const glassMat = new THREE.MeshPhysicalMaterial({ color: 0xa7f3d0, transparent: true, opacity: 0.5, transmission: 0.85, roughness: 0.1 });
  const ptRingMat = new THREE.MeshStandardMaterial({ color: 0x059669, roughness: 0.2, metalness: 0.7 });

  // Main Instrument Body
  const mainChassis = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.8, 1.2), housingMat);
  mainChassis.position.set(-0.35, 0.4, 0);
  mainChassis.castShadow = true;
  group.add(mainChassis);
  interactiveMeshes.push({ mesh: mainChassis, nameEn: 'Conductance Bridge & Frequency Synthesizer Console', nameAr: 'الوحدة المركزية ومولد التردد المتناوب للناقلية', componentId: 'cdt_main_chassis' });

  // LED/LCD Screen
  const screenDisp = new THREE.Mesh(new THREE.PlaneGeometry(0.65, 0.44), new THREE.MeshBasicMaterial({ color: 0x10b981 }));
  screenDisp.position.set(-0.35, 0.5, 0.605);
  group.add(screenDisp);

  // Titration Stand & Measuring Beaker
  const titStand = new THREE.Mesh(new THREE.BoxGeometry(0.85, 0.16, 0.9), standMat);
  titStand.position.set(0.65, 0.08, 0);
  titStand.castShadow = true;
  group.add(titStand);

  const cellBeaker = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.22, 0.5, 12), glassMat);
  cellBeaker.position.set(0.65, 0.43, 0);
  group.add(cellBeaker);

  // 4-Pole Platinum Conductivity Cell Probe
  const probeStem = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.7, 16), glassMat);
  probeStem.position.set(0.65, 0.65, 0.02);
  group.add(probeStem);

  // 4 Platinum Ring Electrodes around probe tip
  for (let i = 0; i < 4; i++) {
    const ring = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.028, 0.015, 16), ptRingMat);
    ring.position.set(0.65, 0.24 + i * 0.045, 0.02);
    group.add(ring);
  }
  interactiveMeshes.push({ mesh: probeStem, nameEn: '4-Pole Platinum Ring Conductivity Cell (USP <645>)', nameAr: 'خلية قياس الناقلية الكهربائية رباعية الأقطاب البلاتينية', componentId: 'cdt_four_pole_cell' });

  // Integrated Pt1000 Temperature Sensor probe tip
  const ptSensor = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, 0.12, 10), new THREE.MeshStandardMaterial({ color: 0x94a3b8, metalness: 0.9 }));
  ptSensor.position.set(0.68, 0.22, 0.02);
  group.add(ptSensor);
  interactiveMeshes.push({ mesh: ptSensor, nameEn: 'Integrated Pt1000 Rapid Temperature Compensator', nameAr: 'حساس الحرارة المدمج Pt1000 للتعويض الحراري الدقيق (25°C)', componentId: 'cdt_temp_compensator' });

  return { group, ledMaterials, interactiveMeshes };
}

// -----------------------------------------------------------------------------
// 6. HIGH-PRECISION DIGITAL ELECTRONIC BURETTE (سحاحات رقمية دقيقة)
// -----------------------------------------------------------------------------
export function buildRealisticDigitalBurette(accentColor: string): SamplePrep3DAssembly {
  const group = new THREE.Group();
  const ledMaterials: THREE.MeshStandardMaterial[] = [];
  const interactiveMeshes: { mesh: THREE.Object3D; nameEn: string; nameAr: string; componentId?: string }[] = [];

  const bottleGlassMat = new THREE.MeshPhysicalMaterial({ color: 0x78350f, transparent: true, opacity: 0.88, roughness: 0.12, ior: 1.54 });
  const blueHeadMat = new THREE.MeshStandardMaterial({ color: 0x1d4ed8, roughness: 0.3, metalness: 0.25 });
  const steelMat = new THREE.MeshStandardMaterial({ color: 0x94a3b8, roughness: 0.2, metalness: 0.85 });

  // Large GL45 Amber Reagent Reservoir Bottle (2500 mL)
  const bottleBase = new THREE.Mesh(new THREE.CylinderGeometry(0.48, 0.52, 1.1, 12), bottleGlassMat);
  bottleBase.position.set(0, 0.55, 0);
  bottleBase.castShadow = true;
  group.add(bottleBase);
  interactiveMeshes.push({ mesh: bottleBase, nameEn: 'Amber Compendial Reagent Reservoir Bottle (GL45)', nameAr: 'قارورة الكاشف الكهرمانية المقاومة للضوء ذات عنق GL45', componentId: 'db_reagent_bottle' });

  // Bottle Neck & GL45 Thread Collar
  const bottleNeck = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, 0.16, 12), bottleGlassMat);
  bottleNeck.position.set(0, 1.18, 0);
  group.add(bottleNeck);

  // Digital Dispensing Unit Head
  const dispenserHead = new THREE.Mesh(new THREE.BoxGeometry(0.72, 0.65, 0.55), blueHeadMat);
  dispenserHead.position.set(0, 1.55, 0);
  dispenserHead.castShadow = true;
  group.add(dispenserHead);
  interactiveMeshes.push({ mesh: dispenserHead, nameEn: 'Digital Electronic Motor-Driven Burette Head', nameAr: 'رأس السحاحة الإلكتروني الرقمي المزود بمحرك خطوي', componentId: 'db_dispenser_head' });

  // High-Contrast LCD Volume Display Window
  const lcdDisplay = new THREE.Mesh(new THREE.PlaneGeometry(0.38, 0.16), new THREE.MeshBasicMaterial({ color: 0x93c5fd }));
  lcdDisplay.position.set(0, 1.62, 0.28);
  group.add(lcdDisplay);
  interactiveMeshes.push({ mesh: lcdDisplay, nameEn: 'Digital LCD Volume Display (0.001 mL Resolution)', nameAr: 'شاشة LCD الرقمية عالية الوضوح بدقة 0.001 مل', componentId: 'db_lcd_screen' });

  // Hand wheels for fine manual/electronic dispensing
  const handWheel = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 0.06, 12), steelMat);
  handWheel.rotation.z = Math.PI / 2;
  handWheel.position.set(0.38, 1.55, 0);
  group.add(handWheel);
  interactiveMeshes.push({ mesh: handWheel, nameEn: 'Touchless Pulse Dispensing Handwheel', nameAr: 'عجلة التدوير النبضية للتحكم الحجمي فائق الدقة', componentId: 'db_handwheel' });

  // Precision Discharge Tube & Recirculation Safety Valve
  const dischargeArm = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.45, 16), new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.1 }));
  dischargeArm.rotation.z = Math.PI / 3.2;
  dischargeArm.position.set(0.35, 1.4, 0.1);
  group.add(dischargeArm);

  const valveKnob = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.04, 16), steelMat);
  valveKnob.position.set(0.18, 1.75, 0.15);
  group.add(valveKnob);
  interactiveMeshes.push({ mesh: dischargeArm, nameEn: 'Discharge Tube with Zero-Loss Safety Recirculation Valve', nameAr: 'أنبوب التصريف الحجمي المزود بصمام تدوير الأمان لمنع الهدر', componentId: 'db_discharge_tube' });

  return { group, ledMaterials, interactiveMeshes, rotatingPart: handWheel };
}
