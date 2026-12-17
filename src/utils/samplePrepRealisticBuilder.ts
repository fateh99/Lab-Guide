// Photorealistic Procedural 3D Assemblies for Sample Preparation Instruments:
// 1. Fume Hood (CH-PREP-01)
// 2. Rotary Evaporator (CH-PREP-02)
// 3. Refrigerated Centrifuge (CH-PREP-03)
// 4. Ultrasonic Bath / Sonicator (CH-PREP-04)
// 5. Solid Phase Extraction (SPE) Vacuum Manifold (CH-PREP-05)
// 6. Vortex Mixer (CH-PREP-06)
import * as THREE from 'three';

export interface SamplePrep3DAssembly {
  group: THREE.Group;
  ledMaterials: THREE.MeshStandardMaterial[];
  interactiveMeshes: { mesh: THREE.Object3D; nameEn: string; nameAr: string; componentId?: string }[];
  liquidMaterials?: THREE.MeshPhysicalMaterial[];
  rotatingPart?: THREE.Object3D;
  vibratingPart?: THREE.Object3D;
}

// -----------------------------------------------------------------------------
// 1. CHEMICAL FUME HOOD (خزانة الغازات وسحب الأبخرة الكيميائية)
// -----------------------------------------------------------------------------
export function buildRealisticFumeHood(accentColor: string): SamplePrep3DAssembly {
  const group = new THREE.Group();
  const ledMaterials: THREE.MeshStandardMaterial[] = [];
  const interactiveMeshes: { mesh: THREE.Object3D; nameEn: string; nameAr: string; componentId?: string }[] = [];

  const mainMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.35, metalness: 0.25 });
  const darkMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.4, metalness: 0.3 });
  const worktopMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.15, metalness: 0.5 });
  const glassMat = new THREE.MeshPhysicalMaterial({
    color: 0x93c5fd,
    transparent: true,
    opacity: 0.38,
    transmission: 0.85,
    roughness: 0.08,
    ior: 1.5,
  });

  // Base Cabinet (Storage under hood)
  const baseCabinet = new THREE.Mesh(new THREE.BoxGeometry(2.4, 1.2, 1.4), darkMat);
  baseCabinet.position.set(0, 0.6, 0);
  baseCabinet.castShadow = true;
  baseCabinet.receiveShadow = true;
  group.add(baseCabinet);
  interactiveMeshes.push({ mesh: baseCabinet, nameEn: 'Safety Storage Base Cabinet', nameAr: 'خزانة التخزين السفلية المقاومة للأحماض', componentId: 'fh_base' });

  // Heavy Epoxy Worktop / Spill Containment Sump
  const worktop = new THREE.Mesh(new THREE.BoxGeometry(2.5, 0.12, 1.5), worktopMat);
  worktop.position.set(0, 1.26, 0);
  worktop.castShadow = true;
  worktop.receiveShadow = true;
  group.add(worktop);
  interactiveMeshes.push({ mesh: worktop, nameEn: 'Epoxy Spill-Containment Worktop', nameAr: 'سطح العمل الإيبوكسي المقاوم للكيماويات', componentId: 'fh_worktop' });

  // Upper Superstructure (Hood Enclosure)
  const leftWall = new THREE.Mesh(new THREE.BoxGeometry(0.12, 1.8, 1.4), mainMat);
  leftWall.position.set(-1.19, 2.22, 0);
  leftWall.castShadow = true;
  group.add(leftWall);

  const rightWall = new THREE.Mesh(new THREE.BoxGeometry(0.12, 1.8, 1.4), mainMat);
  rightWall.position.set(1.19, 2.22, 0);
  rightWall.castShadow = true;
  group.add(rightWall);

  const backBaffle = new THREE.Mesh(new THREE.BoxGeometry(2.26, 1.8, 0.1), mainMat);
  backBaffle.position.set(0, 2.22, -0.65);
  backBaffle.castShadow = true;
  group.add(backBaffle);
  interactiveMeshes.push({ mesh: backBaffle, nameEn: 'Aerodynamic Exhaust Baffle', nameAr: 'حواجز التدفق الهوائي الخلفية المنظمة', componentId: 'fh_baffles' });

  const hoodTop = new THREE.Mesh(new THREE.BoxGeometry(2.5, 0.35, 1.5), mainMat);
  hoodTop.position.set(0, 3.24, 0);
  hoodTop.castShadow = true;
  group.add(hoodTop);

  // Exhaust Duct Collar on Top
  const duct = new THREE.Mesh(
    new THREE.CylinderGeometry(0.3, 0.3, 0.5, 12),
    new THREE.MeshStandardMaterial({ color: 0x94a3b8, metalness: 0.8, roughness: 0.2 })
  );
  duct.position.set(0, 3.66, 0);
  duct.castShadow = true;
  group.add(duct);
  interactiveMeshes.push({ mesh: duct, nameEn: 'Exhaust Duct Collar (EN 14175)', nameAr: 'مخرج أنبوب العادم المركزي وفق معيار EN 14175', componentId: 'fh_exhaust' });

  // Sliding Glass Sash Window with Counterweight Rail
  const sashGlass = new THREE.Mesh(new THREE.BoxGeometry(2.24, 1.2, 0.04), glassMat);
  sashGlass.position.set(0, 2.3, 0.68);
  sashGlass.castShadow = true;
  group.add(sashGlass);
  interactiveMeshes.push({ mesh: sashGlass, nameEn: 'Laminated Tempered Glass Sash', nameAr: 'نافذة الزجاج المصفح المنزلقة مع أثقال الموازنة', componentId: 'fh_sash' });

  // Airflow Face Velocity Monitor Screen
  const monitor = new THREE.Mesh(
    new THREE.BoxGeometry(0.3, 0.22, 0.05),
    new THREE.MeshStandardMaterial({ color: 0x0284c7, metalness: 0.5, roughness: 0.2 })
  );
  monitor.position.set(1.05, 2.7, 0.72);
  group.add(monitor);

  const ledMat = new THREE.MeshStandardMaterial({ color: 0x10b981, emissive: 0x10b981, emissiveIntensity: 0.8 });
  ledMaterials.push(ledMat);
  const monitorLed = new THREE.Mesh(new THREE.CircleGeometry(0.025, 16), ledMat);
  monitorLed.position.set(1.05, 2.76, 0.75);
  group.add(monitorLed);
  interactiveMeshes.push({ mesh: monitor, nameEn: 'Digital Airflow Monitor (0.5 m/s)', nameAr: 'شاشة مراقبة سرعة سحب الهواء (0.5 م/ث)', componentId: 'fh_monitor' });

  return { group, ledMaterials, interactiveMeshes };
}

// -----------------------------------------------------------------------------
// 2. ROTARY EVAPORATOR (المبخر الدوراني للتفريغ وإزالة المذيبات)
// -----------------------------------------------------------------------------
export function buildRealisticRotaryEvaporator(accentColor: string): SamplePrep3DAssembly {
  const group = new THREE.Group();
  const ledMaterials: THREE.MeshStandardMaterial[] = [];
  const interactiveMeshes: { mesh: THREE.Object3D; nameEn: string; nameAr: string; componentId?: string }[] = [];
  const liquidMaterials: THREE.MeshPhysicalMaterial[] = [];

  const baseMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.3, metalness: 0.4 });
  const standMat = new THREE.MeshStandardMaterial({ color: 0x64748b, roughness: 0.25, metalness: 0.8 });
  const motorMat = new THREE.MeshStandardMaterial({ color: 0x0284c7, roughness: 0.25, metalness: 0.3 });
  const glassMat = new THREE.MeshPhysicalMaterial({
    color: 0xffffff,
    transparent: true,
    opacity: 0.35,
    transmission: 0.9,
    roughness: 0.05,
    ior: 1.52,
  });

  // Base Plate
  const base = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.14, 1.2), baseMat);
  base.position.set(0, 0.07, 0);
  base.castShadow = true;
  group.add(base);

  // Digital Heating Water/Oil Bath (left side)
  const bathOuter = new THREE.Mesh(new THREE.CylinderGeometry(0.48, 0.44, 0.42, 12), baseMat);
  bathOuter.position.set(-0.45, 0.35, 0.05);
  bathOuter.castShadow = true;
  group.add(bathOuter);

  const bathWaterMat = new THREE.MeshPhysicalMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.65, transmission: 0.6 });
  liquidMaterials.push(bathWaterMat);
  const bathWater = new THREE.Mesh(new THREE.CylinderGeometry(0.4, 0.4, 0.35, 12), bathWaterMat);
  bathWater.position.set(-0.45, 0.38, 0.05);
  group.add(bathWater);
  interactiveMeshes.push({ mesh: bathOuter, nameEn: 'Digital Heating Bath (5L, 210°C)', nameAr: 'حمام التسخين المائي/الزيتي الرقمي حتى 210°م', componentId: 'rot_bath' });

  // Rotating Evaporation Flask (tilted at 45 degrees into bath)
  const flaskGroup = new THREE.Group();
  flaskGroup.position.set(-0.45, 0.5, 0.05);
  flaskGroup.rotation.z = Math.PI / 6;

  const evapFlask = new THREE.Mesh(new THREE.SphereGeometry(0.3, 12, 10), glassMat);
  evapFlask.castShadow = true;
  flaskGroup.add(evapFlask);

  const liquidMat = new THREE.MeshPhysicalMaterial({ color: 0xf59e0b, transparent: true, opacity: 0.8, transmission: 0.4 });
  liquidMaterials.push(liquidMat);
  const sampleLiquid = new THREE.Mesh(new THREE.SphereGeometry(0.24, 12, 10), liquidMat);
  sampleLiquid.position.set(0, -0.06, 0);
  flaskGroup.add(sampleLiquid);
  group.add(flaskGroup);
  interactiveMeshes.push({ mesh: evapFlask, nameEn: 'Rotating Evaporation Flask (1000 mL)', nameAr: 'دورق التبخير الدوار المخروطي سعة 1000 مل', componentId: 'rot_flask' });

  // Heavy Lift Stand & Drive Motor Column
  const column = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 1.5, 12), standMat);
  column.position.set(0.15, 0.85, -0.15);
  column.castShadow = true;
  group.add(column);

  const motor = new THREE.Mesh(new THREE.BoxGeometry(0.35, 0.45, 0.35), motorMat);
  motor.position.set(0.15, 1.25, -0.1);
  motor.rotation.z = Math.PI / 6;
  motor.castShadow = true;
  group.add(motor);
  interactiveMeshes.push({ mesh: motor, nameEn: 'Brushless Drive Motor (20-280 rpm)', nameAr: 'محرك الدوران عالي العزم الخالي من الفرش', componentId: 'rot_motor' });

  // Vertical Spiral Glass Condenser Column
  const condenser = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 1.2, 12), glassMat);
  condenser.position.set(0.35, 1.55, 0.05);
  group.add(condenser);

  // Inner Spiral Coil (Procedural Helix)
  const spiralMat = new THREE.MeshStandardMaterial({ color: 0x93c5fd, roughness: 0.2, metalness: 0.6 });
  for (let i = 0; i < 18; i++) {
    const angle = i * 0.8;
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.08, 0.015, 8, 16), spiralMat);
    ring.position.set(0.35 + Math.sin(angle) * 0.03, 1.05 + i * 0.055, 0.05 + Math.cos(angle) * 0.03);
    ring.rotation.x = Math.PI / 2;
    group.add(ring);
  }
  interactiveMeshes.push({ mesh: condenser, nameEn: 'Diagonal Glass Condenser (1500 cm²)', nameAr: 'المكثف الزجاجي اللولبي عالي الكفاءة', componentId: 'rot_condenser' });

  // Receiving Solvent Flask (under condenser)
  const receiveFlask = new THREE.Mesh(new THREE.SphereGeometry(0.26, 12, 10), glassMat);
  receiveFlask.position.set(0.35, 0.85, 0.05);
  receiveFlask.castShadow = true;
  group.add(receiveFlask);
  interactiveMeshes.push({ mesh: receiveFlask, nameEn: 'Receiving Solvent Flask with Drain Stopcock', nameAr: 'دورق جمع المذيبات المكثفة مع محبس التصريف', componentId: 'rot_receiver' });

  return { group, ledMaterials, interactiveMeshes, liquidMaterials, rotatingPart: flaskGroup };
}

// -----------------------------------------------------------------------------
// 3. REFRIGERATED HIGH-SPEED CENTRIFUGE (جهاز الطرد المركزي المبرد عالي السرعة)
// -----------------------------------------------------------------------------
export function buildRealisticCentrifuge(accentColor: string): SamplePrep3DAssembly {
  const group = new THREE.Group();
  const ledMaterials: THREE.MeshStandardMaterial[] = [];
  const interactiveMeshes: { mesh: THREE.Object3D; nameEn: string; nameAr: string; componentId?: string }[] = [];

  const bodyMat = new THREE.MeshStandardMaterial({ color: 0xf1f5f9, roughness: 0.25, metalness: 0.35 });
  const darkRimMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.3, metalness: 0.6 });
  const rotorMat = new THREE.MeshStandardMaterial({ color: 0x0284c7, roughness: 0.2, metalness: 0.75 });
  const steelBowlMat = new THREE.MeshStandardMaterial({ color: 0xd4d4d8, roughness: 0.15, metalness: 0.95 });

  // Heavy Benchtop Chassis
  const chassis = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.65, 1.3), bodyMat);
  chassis.position.set(0, 0.325, 0);
  chassis.castShadow = true;
  chassis.receiveShadow = true;
  group.add(chassis);
  interactiveMeshes.push({ mesh: chassis, nameEn: 'Vibration-Damped Steel Chassis', nameAr: 'هيكل الفولاذ الممتص للاهتزازات مع العزل الحراري', componentId: 'cf_chassis' });

  // Stainless Steel Armored Centrifugal Rotor Bowl
  const bowl = new THREE.Mesh(new THREE.CylinderGeometry(0.48, 0.44, 0.35, 12), steelBowlMat);
  bowl.position.set(0, 0.52, -0.05);
  group.add(bowl);
  interactiveMeshes.push({ mesh: bowl, nameEn: 'Armored Stainless Rotor Chamber', nameAr: 'حجرة الدوران المدرعة المقاومة للانفجار', componentId: 'cf_bowl' });

  // 24-Place Fixed-Angle Rotor Assembly (45° angle)
  const rotorGroup = new THREE.Group();
  rotorGroup.position.set(0, 0.55, -0.05);

  const rotor = new THREE.Mesh(new THREE.CylinderGeometry(0.38, 0.34, 0.18, 12), rotorMat);
  rotor.castShadow = true;
  rotorGroup.add(rotor);

  // Microcentrifuge Tubes in Rotor
  const tubeMat = new THREE.MeshStandardMaterial({ color: 0xe0f2fe, roughness: 0.4, metalness: 0.2 });
  for (let i = 0; i < 16; i++) {
    const ang = (i / 16) * Math.PI * 2;
    const tube = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.015, 0.12, 12), tubeMat);
    tube.position.set(Math.cos(ang) * 0.28, 0.03, Math.sin(ang) * 0.28);
    tube.rotation.z = Math.cos(ang) * 0.5;
    tube.rotation.x = -Math.sin(ang) * 0.5;
    rotorGroup.add(tube);
  }

  // Motor Lock Cap (QuickLock)
  const lockCap = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 0.06, 12), darkRimMat);
  lockCap.position.set(0, 0.12, 0);
  rotorGroup.add(lockCap);

  group.add(rotorGroup);
  interactiveMeshes.push({ mesh: rotor, nameEn: 'Fixed-Angle Rotor (24 x 2.0 mL, 15,000 RPM)', nameAr: 'عضو الدوران ثابت الزاوية (24 أنبوب، 15,000 د/د)', componentId: 'cf_rotor' });

  // Front Control Touchscreen Display
  const panel = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.28, 0.04), darkRimMat);
  panel.position.set(0, 0.42, 0.64);
  group.add(panel);

  const screen = new THREE.Mesh(
    new THREE.PlaneGeometry(0.52, 0.22),
    new THREE.MeshBasicMaterial({ color: 0x0284c7 })
  );
  screen.position.set(0, 0.42, 0.665);
  group.add(screen);
  interactiveMeshes.push({ mesh: panel, nameEn: 'Touchscreen Interface (RCF / RPM / -10°C to +40°C)', nameAr: 'شاشة اللمس التفاعلية للسرعة وقوة الطرد RCF والحرارة', componentId: 'cf_screen' });

  // Aerodynamic Hinged Lid with Motorized Dual Lock
  const lid = new THREE.Mesh(new THREE.CylinderGeometry(0.52, 0.54, 0.12, 12), bodyMat);
  lid.position.set(0, 0.72, -0.05);
  lid.castShadow = true;
  group.add(lid);
  interactiveMeshes.push({ mesh: lid, nameEn: 'Motorized Electronic Safety Lid', nameAr: 'غطاء الأمان الإلكتروني المزود بقفل أوتوماتيكي مزدوج', componentId: 'cf_lid' });

  return { group, ledMaterials, interactiveMeshes, rotatingPart: rotorGroup };
}

// -----------------------------------------------------------------------------
// 4. ULTRASONIC BATH / SONICATOR (حمام الموجات فوق الصوتية لإزالة الغازات والاستخلاص)
// -----------------------------------------------------------------------------
export function buildRealisticUltrasonicBath(accentColor: string): SamplePrep3DAssembly {
  const group = new THREE.Group();
  const ledMaterials: THREE.MeshStandardMaterial[] = [];
  const interactiveMeshes: { mesh: THREE.Object3D; nameEn: string; nameAr: string; componentId?: string }[] = [];
  const liquidMaterials: THREE.MeshPhysicalMaterial[] = [];

  const steelMat = new THREE.MeshStandardMaterial({ color: 0x94a3b8, roughness: 0.2, metalness: 0.85 });
  const outerMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.35, metalness: 0.3 });
  const waterMat = new THREE.MeshPhysicalMaterial({
    color: 0x38bdf8,
    transparent: true,
    opacity: 0.7,
    transmission: 0.65,
    roughness: 0.1,
  });
  liquidMaterials.push(waterMat);

  // Outer Housing
  const body = new THREE.Mesh(new THREE.BoxGeometry(1.3, 0.75, 0.9), outerMat);
  body.position.set(0, 0.375, 0);
  body.castShadow = true;
  body.receiveShadow = true;
  group.add(body);
  interactiveMeshes.push({ mesh: body, nameEn: 'Stainless Steel Housing with Damping', nameAr: 'الهيكل الخارجي الفولاذي مع عوازل الاهتزاز', componentId: 'son_body' });

  // Deep-Drawn Stainless Steel Cavitation Tank (SUS304)
  const tank = new THREE.Mesh(new THREE.BoxGeometry(1.05, 0.5, 0.65), steelMat);
  tank.position.set(0, 0.52, -0.05);
  group.add(tank);

  // Ultrasonic Degassing Degassed Water Level
  const water = new THREE.Mesh(new THREE.BoxGeometry(1.0, 0.42, 0.6), waterMat);
  water.position.set(0, 0.5, -0.05);
  group.add(water);
  interactiveMeshes.push({ mesh: tank, nameEn: 'Cavitation Tank (37 kHz / 80 kHz Multi-Frequency)', nameAr: 'حوض التكهف بالموجات فوق الصوتية متعدد الترددات', componentId: 'son_tank' });

  // Perforated Stainless Steel Immersion Basket
  const basket = new THREE.Mesh(new THREE.BoxGeometry(0.92, 0.32, 0.52), steelMat);
  basket.position.set(0, 0.52, -0.05);
  group.add(basket);
  interactiveMeshes.push({ mesh: basket, nameEn: 'Stainless Mesh Sample Suspension Basket', nameAr: 'سلة التعليق الشبكية من الفولاذ المقاوم للصدأ', componentId: 'son_basket' });

  // Front Digital Ultrasonic Power / Degas / Sweep Control Panel
  const panel = new THREE.Mesh(
    new THREE.BoxGeometry(0.5, 0.22, 0.04),
    new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.3, metalness: 0.5 })
  );
  panel.position.set(0, 0.28, 0.455);
  group.add(panel);

  const display = new THREE.Mesh(
    new THREE.PlaneGeometry(0.42, 0.16),
    new THREE.MeshBasicMaterial({ color: 0x0284c7 })
  );
  display.position.set(0, 0.28, 0.48);
  group.add(display);
  interactiveMeshes.push({ mesh: panel, nameEn: 'Degas & Sweep Control Panel', nameAr: 'لوحة التحكم بأنماط التخلص من الغازات Degas وتوزيع الطاقة', componentId: 'son_panel' });

  // Side Drainage Valve
  const drain = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.15, 16), steelMat);
  drain.rotation.z = Math.PI / 2;
  drain.position.set(0.7, 0.2, 0);
  group.add(drain);

  return { group, ledMaterials, interactiveMeshes, liquidMaterials };
}

// -----------------------------------------------------------------------------
// 5. SOLID PHASE EXTRACTION (SPE) VACUUM MANIFOLD (منظومة الاستخلاص بالطور الصلب)
// -----------------------------------------------------------------------------
export function buildRealisticSpeManifold(accentColor: string): SamplePrep3DAssembly {
  const group = new THREE.Group();
  const ledMaterials: THREE.MeshStandardMaterial[] = [];
  const interactiveMeshes: { mesh: THREE.Object3D; nameEn: string; nameAr: string; componentId?: string }[] = [];
  const liquidMaterials: THREE.MeshPhysicalMaterial[] = [];

  const glassBlockMat = new THREE.MeshPhysicalMaterial({
    color: 0xffffff,
    transparent: true,
    opacity: 0.45,
    transmission: 0.88,
    roughness: 0.08,
    ior: 1.5,
  });
  const coverMat = new THREE.MeshStandardMaterial({ color: 0x10b981, roughness: 0.25, metalness: 0.4 });
  const gaugeMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.2, metalness: 0.6 });
  const rackMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.3, metalness: 0.5 });

  // Heavy Borosilicate Glass Vacuum Basin Chamber
  const glassChamber = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.7, 0.8), glassBlockMat);
  glassChamber.position.set(0, 0.4, 0);
  glassChamber.castShadow = true;
  group.add(glassChamber);
  interactiveMeshes.push({ mesh: glassChamber, nameEn: 'Borosilicate Glass Vacuum Basin Block', nameAr: 'حوض التفريغ الزجاجي المصنوع من البوروسيليكات المقاوم للمذيبات', componentId: 'spe_chamber' });

  // Internal Height-Adjustable Collection Tube Rack
  const innerRack = new THREE.Mesh(new THREE.BoxGeometry(1.05, 0.45, 0.65), rackMat);
  innerRack.position.set(0, 0.3, 0);
  group.add(innerRack);
  interactiveMeshes.push({ mesh: innerRack, nameEn: 'Fraction Collection Tube Rack (16x100mm)', nameAr: 'حامل أنابيب تجميع الأطوار المستخلصة القابل لتعديل الارتفاع', componentId: 'spe_rack' });

  // Top Precision Cover Lid with PTFE Stopcock Ports
  const topCover = new THREE.Mesh(new THREE.BoxGeometry(1.28, 0.12, 0.88), coverMat);
  topCover.position.set(0, 0.8, 0);
  topCover.castShadow = true;
  group.add(topCover);
  interactiveMeshes.push({ mesh: topCover, nameEn: 'Precision SPE Manifold Cover (24-Port)', nameAr: 'غطاء المنظومة الدقيق المزود بـ 24 منفذاً مستقلاً', componentId: 'spe_cover' });

  // SPE Cartridges with PTFE Stopcocks
  const cartMat = new THREE.MeshPhysicalMaterial({ color: 0xbae6fd, transparent: true, opacity: 0.75, transmission: 0.7 });
  for (let row = 0; row < 2; row++) {
    for (let col = 0; col < 6; col++) {
      const cx = -0.45 + col * 0.18;
      const cz = -0.16 + row * 0.32;

      // Stopcock knob
      const stopcock = new THREE.Mesh(
        new THREE.CylinderGeometry(0.02, 0.02, 0.06, 12),
        new THREE.MeshStandardMaterial({ color: 0xf59e0b, metalness: 0.3, roughness: 0.3 })
      );
      stopcock.position.set(cx, 0.89, cz);
      group.add(stopcock);

      // Cartridge Barrel
      const cart = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.16, 16), cartMat);
      cart.position.set(cx, 1.0, cz);
      cart.castShadow = true;
      group.add(cart);

      // Sorbent Bed inside (C18 / Silica / HLB)
      const sorbent = new THREE.Mesh(
        new THREE.CylinderGeometry(0.03, 0.03, 0.05, 16),
        new THREE.MeshStandardMaterial({ color: 0xd4d4d8, roughness: 0.9 })
      );
      sorbent.position.set(cx, 0.95, cz);
      group.add(sorbent);
    }
  }

  // Dual Scale Vacuum Gauge with Needle & Bleed Valve
  const gauge = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 0.08, 12), gaugeMat);
  gauge.position.set(0.65, 0.85, 0.2);
  gauge.rotation.x = Math.PI / 2;
  group.add(gauge);

  const dial = new THREE.Mesh(
    new THREE.CircleGeometry(0.1, 14),
    new THREE.MeshBasicMaterial({ color: 0xffffff })
  );
  dial.position.set(0.65, 0.85, 0.245);
  group.add(dial);
  interactiveMeshes.push({ mesh: gauge, nameEn: 'Calibrated Vacuum Gauge & Bleed Valve', nameAr: 'مقياس التفريغ المعاير مع صمام التنفيس الدقيق', componentId: 'spe_gauge' });

  return { group, ledMaterials, interactiveMeshes, liquidMaterials };
}

// -----------------------------------------------------------------------------
// 6. VORTEX MIXER (جهاز الخلط الدوامي عالي التردد)
// -----------------------------------------------------------------------------
export function buildRealisticVortexMixer(accentColor: string): SamplePrep3DAssembly {
  const group = new THREE.Group();
  const ledMaterials: THREE.MeshStandardMaterial[] = [];
  const interactiveMeshes: { mesh: THREE.Object3D; nameEn: string; nameAr: string; componentId?: string }[] = [];

  const bodyMat = new THREE.MeshStandardMaterial({ color: 0x0284c7, roughness: 0.35, metalness: 0.3 });
  const darkMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.4, metalness: 0.5 });
  const rubberMat = new THREE.MeshStandardMaterial({ color: 0x18181b, roughness: 0.85, metalness: 0.05 });

  // Heavy Die-Cast Zinc Alloy Base
  const base = new THREE.Mesh(new THREE.BoxGeometry(0.85, 0.45, 0.85), darkMat);
  base.position.set(0, 0.225, 0);
  base.castShadow = true;
  base.receiveShadow = true;
  group.add(base);

  // Upper Housing Body with Beveled Corners
  const upperBody = new THREE.Mesh(new THREE.BoxGeometry(0.8, 0.35, 0.8), bodyMat);
  upperBody.position.set(0, 0.6, 0);
  upperBody.castShadow = true;
  group.add(upperBody);
  interactiveMeshes.push({ mesh: upperBody, nameEn: 'Die-Cast Zinc Motor Enclosure', nameAr: 'هيكل المحرك المسبوك من سبيكة الزنك عالي الثبات', componentId: 'vx_body' });

  // Concave Silicone Mixing Cup Head
  const cupHead = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.12, 0.22, 12), rubberMat);
  cupHead.position.set(0, 0.88, 0);
  cupHead.castShadow = true;
  group.add(cupHead);
  interactiveMeshes.push({ mesh: cupHead, nameEn: 'Touch-Activated Silicone Mixing Cup', nameAr: 'رأس الخلط السيليكوني المقعر ذو التفعيل باللمس', componentId: 'vx_cup' });

  // Rotary Speed Dial (0 - 3000 RPM)
  const dialKnob = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.06, 12), darkMat);
  dialKnob.rotation.x = Math.PI / 2;
  dialKnob.position.set(-0.18, 0.55, 0.42);
  group.add(dialKnob);
  interactiveMeshes.push({ mesh: dialKnob, nameEn: 'Stepless Speed Regulator (0-3000 RPM)', nameAr: 'مفتاح ضبط السرعة المستمر من 0 إلى 3000 د/د', componentId: 'vx_knob' });

  // Rocker Mode Switch (Touch / Off / Continuous)
  const modeSwitch = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.14, 0.05), darkMat);
  modeSwitch.position.set(0.18, 0.55, 0.42);
  group.add(modeSwitch);
  interactiveMeshes.push({ mesh: modeSwitch, nameEn: '3-Way Mode Switch (Touch / Continuous)', nameAr: 'مفتاح ثلاثي لاختيار وضع التشغيل المستمر أو التلامسي', componentId: 'vx_switch' });

  return { group, ledMaterials, interactiveMeshes, vibratingPart: cupHead };
}

// -----------------------------------------------------------------------------
// 7. DIGITAL HEATING MAGNETIC STIRRER (جهاز التحريك المغناطيسي مع التسخين الرقمي ومستشعر الحرارة)
// -----------------------------------------------------------------------------
export function buildRealisticMagneticStirrer(accentColor: string): SamplePrep3DAssembly {
  const group = new THREE.Group();
  const ledMaterials: THREE.MeshStandardMaterial[] = [];
  const interactiveMeshes: { mesh: THREE.Object3D; nameEn: string; nameAr: string; componentId?: string }[] = [];

  const baseMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.45, metalness: 0.35 });
  const bodyMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.2, metalness: 0.1 });
  const ceramicMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.1, metalness: 0.05 });
  const stainlessMat = new THREE.MeshStandardMaterial({ color: 0x94a3b8, roughness: 0.2, metalness: 0.85 });
  const glassMat = new THREE.MeshPhysicalMaterial({
    color: 0xe0f2fe,
    transparent: true,
    opacity: 0.45,
    transmission: 0.88,
    roughness: 0.06,
    ior: 1.5,
  });
  const liquidMat = new THREE.MeshPhysicalMaterial({
    color: 0x0284c7,
    transparent: true,
    opacity: 0.72,
    transmission: 0.6,
    roughness: 0.1,
  });

  // 1. Heavy Die-Cast Aluminum Base
  const base = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.22, 1.4), baseMat);
  base.position.set(0, 0.11, 0);
  base.castShadow = true;
  base.receiveShadow = true;
  group.add(base);

  // 2. Upper Chemical-Resistant Housing
  const upperBody = new THREE.Mesh(new THREE.BoxGeometry(1.16, 0.25, 1.36), bodyMat);
  upperBody.position.set(0, 0.34, 0);
  upperBody.castShadow = true;
  group.add(upperBody);
  interactiveMeshes.push({
    mesh: upperBody,
    nameEn: 'Chemical-Resistant Sealed Enclosure (IP42)',
    nameAr: 'هيكل الألمنيوم المسبوك المقاوم للانسكابات الكيميائية',
    componentId: 'ms_enclosure',
  });

  // 3. Top Ceramic-Coated Heating Workplate (ø 135 mm equivalent)
  const plateRing = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.5, 0.05, 12), stainlessMat);
  plateRing.position.set(0, 0.49, -0.15);
  group.add(plateRing);

  const plate = new THREE.Mesh(new THREE.CylinderGeometry(0.48, 0.48, 0.06, 12), ceramicMat);
  plate.position.set(0, 0.52, -0.15);
  plate.castShadow = true;
  plate.receiveShadow = true;
  group.add(plate);
  interactiveMeshes.push({
    mesh: plate,
    nameEn: 'White Ceramic-Coated Heating Plate (Up to 340°C)',
    nameAr: 'سطح التسخين السيراميكي الأبيض المقاوم للأحماض والخدش',
    componentId: 'ms_plate',
  });

  // 4. Borosilicate Reaction Beaker (250 mL)
  const beaker = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.32, 0.62, 12), glassMat);
  beaker.position.set(0, 0.86, -0.15);
  beaker.castShadow = true;
  group.add(beaker);
  interactiveMeshes.push({
    mesh: beaker,
    nameEn: 'Borosilicate Glass Reaction Beaker (USP Grade)',
    nameAr: 'بيشر زجاجي بوروسيليكاتي مقسى لتحضير المحاليل',
    componentId: 'ms_beaker',
  });

  // Liquid Solution Inside Beaker
  const liquid = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.3, 0.42, 12), liquidMat);
  liquid.position.set(0, 0.77, -0.15);
  group.add(liquid);

  // 5. PTFE Magnetic Stir Bar inside the beaker (Rotates!)
  const stirBar = new THREE.Mesh(
    new THREE.CylinderGeometry(0.04, 0.04, 0.22, 16),
    new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.3, metalness: 0.1 })
  );
  stirBar.rotation.z = Math.PI / 2;
  stirBar.position.set(0, 0.58, -0.15);
  group.add(stirBar);
  interactiveMeshes.push({
    mesh: stirBar,
    nameEn: 'PTFE Magnetic Stirring Bar (Octagonal Pivot)',
    nameAr: 'قضيب التحريك المغناطيسي التفلوني PTFE مع حلقة ارتكاز',
    componentId: 'ms_stir_bar',
  });

  // 6. External Pt1000 Temperature Immersion Probe & Stand
  const standRod = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 1.25, 16), stainlessMat);
  standRod.position.set(0.48, 0.88, -0.52);
  group.add(standRod);

  const clampArm = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.04, 0.05), stainlessMat);
  clampArm.position.set(0.24, 1.35, -0.34);
  group.add(clampArm);

  const probe = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 0.65, 16), stainlessMat);
  probe.position.set(0.0, 1.05, -0.15);
  group.add(probe);
  interactiveMeshes.push({
    mesh: probe,
    nameEn: 'External Pt1000 Immersion Temperature Probe',
    nameAr: 'مستشعر الحرارة المغمور الرقمي الدقيق Pt1000 (±0.2°C)',
    componentId: 'ms_probe',
  });

  // Coiled Cable connecting probe to rear port
  const cable = new THREE.Mesh(
    new THREE.CylinderGeometry(0.01, 0.01, 0.6, 8),
    new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.8 })
  );
  cable.position.set(0.35, 0.9, -0.45);
  cable.rotation.z = 0.5;
  group.add(cable);

  // 7. Front Digital Control Panel & LCD Screen
  const lcdScreen = new THREE.Mesh(
    new THREE.BoxGeometry(0.55, 0.16, 0.02),
    new THREE.MeshStandardMaterial({
      color: 0x047857,
      emissive: 0x064e3b,
      emissiveIntensity: 0.4,
      roughness: 0.2,
      metalness: 0.6,
    })
  );
  lcdScreen.position.set(0, 0.35, 0.69);
  group.add(lcdScreen);
  interactiveMeshes.push({
    mesh: lcdScreen,
    nameEn: 'Dual Digital LCD (Temperature & RPM Display)',
    nameAr: 'شاشة العرض الرقمية المزدوجة لدرجة الحرارة وسرعة الدوران',
    componentId: 'ms_display',
  });

  // Dual Rotary Control Knobs (Heat & Speed)
  const knobLeft = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.05, 12), baseMat);
  knobLeft.rotation.x = Math.PI / 2;
  knobLeft.position.set(-0.35, 0.24, 0.7);
  group.add(knobLeft);

  const knobRight = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.05, 12), baseMat);
  knobRight.rotation.x = Math.PI / 2;
  knobRight.position.set(0.35, 0.24, 0.7);
  group.add(knobRight);

  return {
    group,
    ledMaterials,
    interactiveMeshes,
    liquidMaterials: [liquidMat],
    rotatingPart: stirBar,
  };
}

// -----------------------------------------------------------------------------
// 8. GLASS VACUUM SOLVENT FILTRATION ASSEMBLY (منظومة ترشيح وتفريغ غازات الأطوار المتحركة بالتفريغ)
// -----------------------------------------------------------------------------
export function buildRealisticSolventFiltration(accentColor: string): SamplePrep3DAssembly {
  const group = new THREE.Group();
  const ledMaterials: THREE.MeshStandardMaterial[] = [];
  const interactiveMeshes: { mesh: THREE.Object3D; nameEn: string; nameAr: string; componentId?: string }[] = [];

  const borosilicateMat = new THREE.MeshPhysicalMaterial({
    color: 0xbae6fd,
    transparent: true,
    opacity: 0.42,
    transmission: 0.9,
    roughness: 0.05,
    ior: 1.51,
  });

  const liquidMat = new THREE.MeshPhysicalMaterial({
    color: 0x0284c7,
    transparent: true,
    opacity: 0.65,
    transmission: 0.65,
    roughness: 0.1,
  });

  const fritMat = new THREE.MeshStandardMaterial({
    color: 0xe2e8f0,
    roughness: 0.85,
    metalness: 0.1,
    transparent: true,
    opacity: 0.85,
  });

  const clampMat = new THREE.MeshStandardMaterial({
    color: 0x0284c7, // Anodized aluminum blue clamp
    roughness: 0.25,
    metalness: 0.75,
  });

  const membraneMat = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    roughness: 0.95,
  });

  // 1. Heavy-Wall Borosilicate 1000 mL Filtering Flask (Conical / Erlenmeyer Base)
  const flaskBase = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.62, 0.85, 12), borosilicateMat);
  flaskBase.position.set(0, 0.43, 0);
  flaskBase.castShadow = true;
  group.add(flaskBase);
  interactiveMeshes.push({
    mesh: flaskBase,
    nameEn: 'Borosilicate 3.3 Vacuum Filter Flask (1000 mL)',
    nameAr: 'قارورة الترشيح الفراغية الزجاجية سعة 1000 مل (بوروسيليكات 3.3)',
    componentId: 'sf_flask',
  });

  // Filtered Mobile Phase Pool inside flask
  const pool = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.55, 0.35, 12), liquidMat);
  pool.position.set(0, 0.2, 0);
  group.add(pool);

  // Ground 40/35 Glass Neck
  const flaskNeck = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, 0.22, 12), borosilicateMat);
  flaskNeck.position.set(0, 0.95, 0);
  group.add(flaskNeck);

  // Side-Arm Vacuum Tubulation Barb
  const sideArm = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.28, 16), borosilicateMat);
  sideArm.rotation.z = Math.PI / 3;
  sideArm.position.set(0.22, 0.92, 0);
  group.add(sideArm);

  // Flexible Vacuum Hose running from side barb
  const vacHose = new THREE.Mesh(
    new THREE.CylinderGeometry(0.04, 0.04, 0.5, 16),
    new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.7 })
  );
  vacHose.rotation.z = Math.PI / 2.5;
  vacHose.position.set(0.48, 0.85, 0);
  group.add(vacHose);
  interactiveMeshes.push({
    mesh: vacHose,
    nameEn: 'Reinforced Vacuum Tubing & Pump Connection',
    nameAr: 'أنبوب التفريغ المعزز الواصل بمضخة السحب الفراغي',
    componentId: 'sf_vacuum_hose',
  });

  // 2. Sintered Fritted Glass Support Base (Porosity 2 / 10-16 µm)
  const supportBase = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.16, 0.16, 12), borosilicateMat);
  supportBase.position.set(0, 1.12, 0);
  group.add(supportBase);

  const fritDisc = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.28, 0.03, 12), fritMat);
  fritDisc.position.set(0, 1.2, 0);
  group.add(fritDisc);
  interactiveMeshes.push({
    mesh: fritDisc,
    nameEn: 'Sintered Glass Fritted Support Base (Grade 2)',
    nameAr: 'قرص التلبيد الزجاجي المسامي الداعم للغشاء (مسامية 10-16 ميكرون)',
    componentId: 'sf_frit',
  });

  // 3. 47 mm Microporous Membrane Filter Disc
  const membrane = new THREE.Mesh(new THREE.CylinderGeometry(0.27, 0.27, 0.008, 12), membraneMat);
  membrane.position.set(0, 1.22, 0);
  group.add(membrane);
  interactiveMeshes.push({
    mesh: membrane,
    nameEn: '47mm PTFE / Nylon Microporous Membrane (0.45 µm)',
    nameAr: 'غشاء الفلترة الدقيق 47 ملم (نايلون / PTFE 0.45 ميكرون)',
    componentId: 'sf_membrane',
  });

  // 4. Anodized Aluminum Spring Clamp
  const clamp = new THREE.Mesh(new THREE.TorusGeometry(0.34, 0.04, 8, 16), clampMat);
  clamp.rotation.x = Math.PI / 2;
  clamp.position.set(0, 1.25, 0);
  clamp.castShadow = true;
  group.add(clamp);

  const clampHandle = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.06, 0.22), clampMat);
  clampHandle.position.set(0.36, 1.25, 0);
  group.add(clampHandle);
  interactiveMeshes.push({
    mesh: clamp,
    nameEn: 'Anodized Aluminum Quick-Release Spring Clamp',
    nameAr: 'ملقط التثبيت المصنوع من الألمنيوم المؤكسد سريع الإغلاق',
    componentId: 'sf_clamp',
  });

  // 5. Graduated Cylindrical Glass Funnel (300 mL)
  const funnel = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.3, 0.72, 12), borosilicateMat);
  funnel.position.set(0, 1.62, 0);
  funnel.castShadow = true;
  group.add(funnel);
  interactiveMeshes.push({
    mesh: funnel,
    nameEn: 'Graduated Borosilicate Funnel (300 mL, USP <621>)',
    nameAr: 'قمع الترشيح الزجاجي المدرج سعة 300 مل (مطابق لدستور الأدوية USP 621)',
    componentId: 'sf_funnel',
  });

  // Unfiltered Liquid Solution inside funnel
  const funnelLiquid = new THREE.Mesh(new THREE.CylinderGeometry(0.29, 0.28, 0.3, 12), liquidMat);
  funnelLiquid.position.set(0, 1.45, 0);
  group.add(funnelLiquid);

  return {
    group,
    ledMaterials,
    interactiveMeshes,
    liquidMaterials: [liquidMat],
  };
}

// -----------------------------------------------------------------------------
// 9. DIGITAL BOTTLE-TOP DISPENSER (موزع السوائل الرقمي عالي الدقة لزجاجات الكواشف)
// -----------------------------------------------------------------------------
export function buildRealisticBottleTopDispenser(accentColor: string): SamplePrep3DAssembly {
  const group = new THREE.Group();
  const ledMaterials: THREE.MeshStandardMaterial[] = [];
  const interactiveMeshes: { mesh: THREE.Object3D; nameEn: string; nameAr: string; componentId?: string }[] = [];

  const amberGlassMat = new THREE.MeshPhysicalMaterial({
    color: 0x78350f, // Deep amber reagent bottle glass
    transparent: true,
    opacity: 0.78,
    transmission: 0.45,
    roughness: 0.1,
    ior: 1.54,
  });

  const clearGlassMat = new THREE.MeshPhysicalMaterial({
    color: 0xf0fdf4,
    transparent: true,
    opacity: 0.35,
    transmission: 0.92,
    roughness: 0.05,
    ior: 1.5,
  });

  const ceramicPistonMat = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    roughness: 0.15,
    metalness: 0.1,
  });

  const ptfeMat = new THREE.MeshStandardMaterial({
    color: 0xf8fafc,
    roughness: 0.3,
    metalness: 0.05,
  });

  const housingMat = new THREE.MeshStandardMaterial({
    color: 0x0284c7, // Clinical blue chemical-resistant PP/ETFE
    roughness: 0.35,
    metalness: 0.2,
  });

  const accentMat = new THREE.MeshStandardMaterial({
    color: 0x0f172a,
    roughness: 0.4,
    metalness: 0.4,
  });

  // 1. Amber Laboratory GL45 Reagent Reservoir Bottle (1000 mL)
  const bottle = new THREE.Mesh(new THREE.CylinderGeometry(0.48, 0.52, 1.15, 12), amberGlassMat);
  bottle.position.set(0, 0.58, 0);
  bottle.castShadow = true;
  group.add(bottle);
  interactiveMeshes.push({
    mesh: bottle,
    nameEn: 'Amber Glass GL45 Reagent Reservoir (1000 mL)',
    nameAr: 'زجاجة الكواشف العنبرية المانعة للضوء ذات العنق القياسي GL45',
    componentId: 'bd_bottle',
  });

  // GL45 Bottle Neck & Threaded Valve Collar
  const neckCollar = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, 0.18, 12), ptfeMat);
  neckCollar.position.set(0, 1.22, 0);
  group.add(neckCollar);

  // 2. Safety Recirculation Valve Block
  const valveBlock = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.24, 0.34), housingMat);
  valveBlock.position.set(0, 1.4, 0);
  group.add(valveBlock);

  const valveSwitch = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.1, 16), accentMat);
  valveSwitch.rotation.z = Math.PI / 2;
  valveSwitch.position.set(-0.21, 1.4, 0);
  group.add(valveSwitch);
  interactiveMeshes.push({
    mesh: valveBlock,
    nameEn: 'Safety Recirculation Valve Block (De-aeration)',
    nameAr: 'كتلة صمام تدوير المحلول وتفريغ الهواء لضمان دقة السحب',
    componentId: 'bd_valve',
  });

  // 3. Calibrated Borosilicate Measuring Cylinder (Graduated Barrel)
  const cylinder = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.85, 12), clearGlassMat);
  cylinder.position.set(0, 1.92, 0);
  group.add(cylinder);

  // Alumina Ceramic Floating Piston inside cylinder
  const piston = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 0.28, 12), ceramicPistonMat);
  piston.position.set(0, 2.05, 0);
  group.add(piston);
  interactiveMeshes.push({
    mesh: cylinder,
    nameEn: 'Calibrated Glass Cylinder with High-Purity Ceramic Piston',
    nameAr: 'أسطوانة المعايرة الزجاجية مع المكبس الخزفي فائق الدقة (Al2O3 99.7%)',
    componentId: 'bd_cylinder',
  });

  // 4. Digital Volume Adjuster Track & Top Push Block
  const topBlock = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.22, 0.28), housingMat);
  topBlock.position.set(0, 2.45, 0);
  topBlock.castShadow = true;
  group.add(topBlock);

  const volumeDisplay = new THREE.Mesh(
    new THREE.BoxGeometry(0.18, 0.08, 0.02),
    new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.1 })
  );
  volumeDisplay.position.set(0, 2.45, 0.15);
  group.add(volumeDisplay);
  interactiveMeshes.push({
    mesh: topBlock,
    nameEn: 'Digital Volume Setting Knob & Quick-Lock Mechanism',
    nameAr: 'آلية ضبط الحجم الرقمية السريعة مع قفل الأمان التدريجي',
    componentId: 'bd_volume_adjuster',
  });

  // 5. Curved Discharge Cannula Spout with Safety Cap
  const dischargePipe = new THREE.Mesh(
    new THREE.CylinderGeometry(0.035, 0.035, 0.45, 16),
    new THREE.MeshStandardMaterial({ color: 0x0284c7, roughness: 0.3, metalness: 0.3 })
  );
  dischargePipe.rotation.x = Math.PI / 2.3;
  dischargePipe.position.set(0, 1.48, 0.35);
  group.add(dischargePipe);

  const dischargeTip = new THREE.Mesh(
    new THREE.CylinderGeometry(0.02, 0.035, 0.22, 16),
    new THREE.MeshStandardMaterial({ color: 0x0284c7, roughness: 0.3, metalness: 0.3 })
  );
  dischargeTip.rotation.x = Math.PI;
  dischargeTip.position.set(0, 1.34, 0.58);
  group.add(dischargeTip);

  const safetyCap = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.08, 16), accentMat);
  safetyCap.position.set(0, 1.22, 0.58);
  group.add(safetyCap);
  interactiveMeshes.push({
    mesh: dischargeTip,
    nameEn: 'Discharge Cannula with Anti-Drip Safety Closure Cap',
    nameAr: 'فوهة الصرف المعقوفة المزودة بغطاء أمان مانع للتنقيط والتبخر',
    componentId: 'bd_discharge',
  });

  // 6. Telescopic FEP Suction Tube descending inside the bottle
  const suctionTube = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 1.05, 16), ptfeMat);
  suctionTube.position.set(0, 0.65, 0);
  group.add(suctionTube);

  return {
    group,
    ledMaterials,
    interactiveMeshes,
  };
}

// -----------------------------------------------------------------------------
// 10. TYPE 1 ULTRAPURE WATER SYSTEM (محطة إنتاج المياه فائقة النقاء للصناعات الدوائية)
// -----------------------------------------------------------------------------
export function buildRealisticUltrapureWater(accentColor: string): SamplePrep3DAssembly {
  const group = new THREE.Group();
  const ledMaterials: THREE.MeshStandardMaterial[] = [];
  const interactiveMeshes: { mesh: THREE.Object3D; nameEn: string; nameAr: string; componentId?: string }[] = [];

  const cabinetWhiteMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.2, metalness: 0.15 });
  const cabinetDarkMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.35, metalness: 0.45 });
  const stainlessMat = new THREE.MeshStandardMaterial({ color: 0x94a3b8, roughness: 0.25, metalness: 0.85 });
  const clearDoorMat = new THREE.MeshPhysicalMaterial({
    color: 0x93c5fd,
    transparent: true,
    opacity: 0.35,
    transmission: 0.85,
    roughness: 0.08,
  });

  // 1. Clinical Tower Cabinet (Main Benchtop Unit)
  const chassis = new THREE.Mesh(new THREE.BoxGeometry(1.1, 1.65, 1.1), cabinetWhiteMat);
  chassis.position.set(-0.25, 0.825, 0);
  chassis.castShadow = true;
  chassis.receiveShadow = true;
  group.add(chassis);
  interactiveMeshes.push({
    mesh: chassis,
    nameEn: 'Main Ultrapure Water System Enclosure',
    nameAr: 'الهيكل الخارجي المعزول لمحطة إنتاج مياه Type 1',
    componentId: 'uw_chassis',
  });

  // Recessed Front Cartridge Service Door
  const cartridgeDoor = new THREE.Mesh(new THREE.BoxGeometry(0.85, 0.75, 0.04), clearDoorMat);
  cartridgeDoor.position.set(-0.25, 0.55, 0.56);
  group.add(cartridgeDoor);

  // Twin Mixed-Bed Ion-Exchange Polishing Cartridges inside
  const cartLeft = new THREE.Mesh(
    new THREE.CylinderGeometry(0.12, 0.12, 0.62, 12),
    new THREE.MeshStandardMaterial({ color: 0x0284c7, roughness: 0.3 })
  );
  cartLeft.position.set(-0.45, 0.55, 0.35);
  group.add(cartLeft);

  const cartRight = new THREE.Mesh(
    new THREE.CylinderGeometry(0.12, 0.12, 0.62, 12),
    new THREE.MeshStandardMaterial({ color: 0x0ea5e9, roughness: 0.3 })
  );
  cartRight.position.set(-0.05, 0.55, 0.35);
  group.add(cartRight);
  interactiveMeshes.push({
    mesh: cartLeft,
    nameEn: 'Dual Ion-Exchange & Organex Polishing Cartridge Bay',
    nameAr: 'حجرة خراطيش التبادل الأيوني وتنقية المواد العضوية (18.2 MΩ·cm)',
    componentId: 'uw_cartridges',
  });

  // 2. High-Resolution Resistivity & TOC Digital Display Screen
  const hudScreen = new THREE.Mesh(
    new THREE.BoxGeometry(0.75, 0.42, 0.03),
    new THREE.MeshStandardMaterial({
      color: 0x0f172a,
      emissive: 0x0284c7,
      emissiveIntensity: 0.35,
      roughness: 0.15,
      metalness: 0.8,
    })
  );
  hudScreen.position.set(-0.25, 1.25, 0.56);
  group.add(hudScreen);
  interactiveMeshes.push({
    mesh: hudScreen,
    nameEn: 'Digital Touchscreen (18.2 MΩ·cm & TOC Display)',
    nameAr: 'شاشة اللمس الرقمية لعرض المقاومة النوعية 18.2 MΩ·cm ونسبة TOC',
    componentId: 'uw_display',
  });

  // Status LED Bar under screen
  const ledBar = new THREE.Mesh(
    new THREE.BoxGeometry(0.65, 0.03, 0.02),
    new THREE.MeshStandardMaterial({
      color: 0x10b981,
      emissive: 0x10b981,
      emissiveIntensity: 0.8,
    })
  );
  ledBar.position.set(-0.25, 1.02, 0.57);
  group.add(ledBar);
  ledMaterials.push(ledBar.material as THREE.MeshStandardMaterial);

  // 3. Ergonomic Point-of-Use Remote Dispenser Wand (POU Arm)
  const armBase = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.45, 16), cabinetDarkMat);
  armBase.position.set(0.6, 0.22, 0.3);
  group.add(armBase);

  const armPillar = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 1.25, 16), stainlessMat);
  armPillar.position.set(0.6, 0.85, 0.3);
  group.add(armPillar);

  const wandHead = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.32, 0.25), cabinetDarkMat);
  wandHead.position.set(0.6, 1.35, 0.5);
  wandHead.castShadow = true;
  group.add(wandHead);
  interactiveMeshes.push({
    mesh: wandHead,
    nameEn: 'Ergonomic Point-of-Use Dispenser Wand (Volumetric Delivery)',
    nameAr: 'ذراع ومسدس التوزيع الفوري المرن المزود بنظام السحب الحجمي الدقيق',
    componentId: 'uw_dispenser_wand',
  });

  // 4. 0.22 µm PES Terminal Sterilizing Capsule Filter (Millipak Style)
  const filterCapsule = new THREE.Mesh(
    new THREE.CylinderGeometry(0.06, 0.06, 0.22, 12),
    new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.2 })
  );
  filterCapsule.position.set(0.6, 1.15, 0.58);
  group.add(filterCapsule);
  interactiveMeshes.push({
    mesh: filterCapsule,
    nameEn: 'Terminal 0.22 µm PES Sterile Final Filter Capsule',
    nameAr: 'كبسولة الفلترة النهائية المعقمة 0.22 ميكرون (PES Membrane)',
    componentId: 'uw_filter',
  });

  // 5. 185/254 nm Dual-Wavelength UV Reactor Chamber (Internal)
  const uvReactor = new THREE.Mesh(
    new THREE.CylinderGeometry(0.08, 0.08, 0.45, 16),
    new THREE.MeshStandardMaterial({
      color: 0x8b5cf6,
      emissive: 0x7c3aed,
      emissiveIntensity: 0.4,
      metalness: 0.8,
    })
  );
  uvReactor.position.set(-0.55, 1.15, -0.2);
  group.add(uvReactor);
  interactiveMeshes.push({
    mesh: uvReactor,
    nameEn: '185/254 nm Dual-Wavelength Photo-Oxidation UV Lamp',
    nameAr: 'وحدة الأكسدة الضوئية بالأشعة فوق البنفسجية 185/254 نانومتر لخفض الكربون العضوي',
    componentId: 'uw_uv_lamp',
  });

  return {
    group,
    ledMaterials,
    interactiveMeshes,
  };
}

// -----------------------------------------------------------------------------
// 11. AUTOMATIC GLASSWARE WASHER & THERMAL DISINFECTOR (غسالة ومجففة الزجاجيات المخبرية الأوتوماتيكية)
// -----------------------------------------------------------------------------
export function buildRealisticGlasswareWasher(accentColor: string): SamplePrep3DAssembly {
  const group = new THREE.Group();
  const ledMaterials: THREE.MeshStandardMaterial[] = [];
  const interactiveMeshes: { mesh: THREE.Object3D; nameEn: string; nameAr: string; componentId?: string }[] = [];

  const satinStainlessMat = new THREE.MeshStandardMaterial({
    color: 0x94a3b8,
    roughness: 0.35,
    metalness: 0.85,
  });

  const polishedStainlessMat = new THREE.MeshStandardMaterial({
    color: 0xcfd8dc,
    roughness: 0.15,
    metalness: 0.95,
  });

  const darkPanelMat = new THREE.MeshStandardMaterial({
    color: 0x0f172a,
    roughness: 0.4,
    metalness: 0.3,
  });

  const glassWindowMat = new THREE.MeshPhysicalMaterial({
    color: 0x64748b,
    transparent: true,
    opacity: 0.45,
    transmission: 0.8,
    roughness: 0.08,
    ior: 1.52,
  });

  // 1. Heavy AISI 316L Stainless Steel Outer Cabinet (Chassis)
  const chassis = new THREE.Mesh(new THREE.BoxGeometry(1.6, 1.75, 1.4), satinStainlessMat);
  chassis.position.set(0, 0.875, 0);
  chassis.castShadow = true;
  chassis.receiveShadow = true;
  group.add(chassis);
  interactiveMeshes.push({
    mesh: chassis,
    nameEn: 'AISI 316L Stainless Steel Washer Cabinet',
    nameAr: 'الهيكل الخارجي من الستانلس ستيل 316L المقاوم للصدأ والمطهرات',
    componentId: 'gw_chassis',
  });

  // 2. Microprocessor Touch Control Panel & Digital Display (Fascia)
  const fascia = new THREE.Mesh(new THREE.BoxGeometry(1.58, 0.32, 0.05), darkPanelMat);
  fascia.position.set(0, 1.58, 0.71);
  group.add(fascia);

  const displayScreen = new THREE.Mesh(
    new THREE.BoxGeometry(0.55, 0.16, 0.02),
    new THREE.MeshStandardMaterial({
      color: 0x0284c7,
      emissive: 0x0369a1,
      emissiveIntensity: 0.5,
      roughness: 0.1,
      metalness: 0.7,
    })
  );
  displayScreen.position.set(-0.25, 1.58, 0.74);
  group.add(displayScreen);
  interactiveMeshes.push({
    mesh: fascia,
    nameEn: 'Microprocessor Cycle Controller & 93°C Thermal Disinfection Display',
    nameAr: 'لوحة التحكم الرقمية المبرمجة مع برامج التعقيم الحراري حتى 93°C',
    componentId: 'gw_control',
  });

  // 3. Drop-Down Double-Insulated Front Door with Viewing Window
  const doorFrame = new THREE.Mesh(new THREE.BoxGeometry(1.56, 1.25, 0.08), satinStainlessMat);
  doorFrame.position.set(0, 0.76, 0.71);
  group.add(doorFrame);

  const doorWindow = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.78, 0.04), glassWindowMat);
  doorWindow.position.set(0, 0.76, 0.74);
  group.add(doorWindow);
  interactiveMeshes.push({
    mesh: doorFrame,
    nameEn: 'Double-Insulated Drop-Down Door with Tempered Glass Window',
    nameAr: 'الباب الخارجي المصفح مع نافذة زجاجية مزدوجة معزولة حرارياً',
    componentId: 'gw_door',
  });

  // Heavy Ergonomic Door Handle
  const doorHandle = new THREE.Mesh(new THREE.BoxGeometry(0.85, 0.05, 0.06), polishedStainlessMat);
  doorHandle.position.set(0, 1.3, 0.78);
  group.add(doorHandle);

  // 4. Internal Stainless Steel Washing Chamber (Visible behind glass)
  const chamber = new THREE.Mesh(new THREE.BoxGeometry(1.3, 1.05, 1.1), polishedStainlessMat);
  chamber.position.set(0, 0.76, 0.1);
  group.add(chamber);

  // Upper & Lower Injector Wire Baskets
  const basketLower = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.12, 0.95), polishedStainlessMat);
  basketLower.position.set(0, 0.45, 0.1);
  group.add(basketLower);

  const basketUpper = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.12, 0.95), polishedStainlessMat);
  basketUpper.position.set(0, 0.95, 0.1);
  group.add(basketUpper);
  interactiveMeshes.push({
    mesh: basketUpper,
    nameEn: 'Upper & Lower Injector Baskets for Volumetric Glassware',
    nameAr: 'سلال الغسيل العلوية والسفلية المزودة بحواقن نفاثة للزجاجيات الحجمية',
    componentId: 'gw_racks',
  });

  // Spindle Injector Nozzles for Flasks (vertical pins)
  for (let i = -0.35; i <= 0.35; i += 0.25) {
    const nozzle = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 0.25, 12), polishedStainlessMat);
    nozzle.position.set(i, 0.6, 0.1);
    group.add(nozzle);
  }

  // 5. Rotating Stainless Steel Spray Arms (Asymmetric High Pressure Jets)
  const sprayArmLower = new THREE.Mesh(new THREE.BoxGeometry(0.85, 0.03, 0.06), polishedStainlessMat);
  sprayArmLower.position.set(0, 0.35, 0.1);
  group.add(sprayArmLower);

  const sprayArmUpper = new THREE.Mesh(new THREE.BoxGeometry(0.85, 0.03, 0.06), polishedStainlessMat);
  sprayArmUpper.position.set(0, 0.82, 0.1);
  group.add(sprayArmUpper);
  interactiveMeshes.push({
    mesh: sprayArmLower,
    nameEn: 'High-Pressure Rotating Stainless Steel Spray Arms',
    nameAr: 'أذرع الرش الدوارة العلوية والسفلية المصنوعة من الستانلس ستيل المقاوم',
    componentId: 'gw_spray_arms',
  });

  // 6. HEPA-Filtered Hot Air Drying System (Exhaust plenum on top rear)
  const dryingDuct = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.22, 0.35), darkPanelMat);
  dryingDuct.position.set(0.45, 1.82, -0.35);
  group.add(dryingDuct);
  interactiveMeshes.push({
    mesh: dryingDuct,
    nameEn: 'HEPA-Filtered Forced-Air Hot Drying Turbine',
    nameAr: 'منظومة التجفيف بالهواء الساخن المضغوط المفلتر عبر مرشح HEPA H14',
    componentId: 'gw_drying_system',
  });

  return {
    group,
    ledMaterials,
    interactiveMeshes,
    rotatingPart: sprayArmLower,
  };
}
