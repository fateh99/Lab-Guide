// High-Fidelity Photorealistic Atomic Absorption Spectrometer (AAS) 3D Model Assembly
import * as THREE from 'three';
import { createBrushedMetalCanvas } from './labTextures';

export interface Aas3DAssembly {
  group: THREE.Group;
  ledMaterials: THREE.MeshStandardMaterial[];
  interactiveMeshes: { mesh: THREE.Object3D; nameEn: string; nameAr: string; componentId?: string }[];
  liquidMaterials: THREE.MeshPhysicalMaterial[];
  flameMaterial?: THREE.MeshStandardMaterial;
  hclLampMaterials: THREE.MeshStandardMaterial[];
}

export function createAasScreenCanvas(
  element: string = 'Pb 283.3 nm',
  concentration: string = '12.45 ppm',
  flameType: string = 'Air-C2H2 Flame'
): HTMLCanvasElement {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 256;
  const ctx = canvas.getContext('2d')!;

  // Industrial deep cyan-gray gradient
  const grad = ctx.createLinearGradient(0, 0, 0, 256);
  grad.addColorStop(0, '#041019');
  grad.addColorStop(1, '#0e2433');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 512, 256);

  // Digital grid
  ctx.strokeStyle = 'rgba(245, 158, 11, 0.15)';
  ctx.lineWidth = 1;
  for (let x = 0; x < 512; x += 32) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, 256);
    ctx.stroke();
  }
  for (let y = 0; y < 256; y += 32) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(512, y);
    ctx.stroke();
  }

  // Header Banner
  ctx.fillStyle = 'rgba(245, 158, 11, 0.25)';
  ctx.fillRect(16, 12, 480, 38);
  ctx.fillStyle = '#f59e0b';
  ctx.font = 'bold 16px "JetBrains Mono", monospace';
  ctx.fillText('ATOMIC ABSORPTION SPECTROMETER (AAS)', 26, 37);

  // Flame Interlock Status (Safe green / Active amber)
  ctx.fillStyle = '#10b981';
  ctx.beginPath();
  ctx.arc(465, 31, 6, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#6ee7b7';
  ctx.font = 'bold 10px monospace';
  ctx.fillText('FLAME ON', 400, 35);

  // Primary Metrics
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 30px "JetBrains Mono", monospace';
  ctx.fillText(concentration, 30, 95);
  ctx.fillStyle = '#94a3b8';
  ctx.font = '12px sans-serif';
  ctx.fillText('CALCULATED CONCENTRATION (AAS)', 32, 115);

  ctx.fillStyle = '#38bdf8';
  ctx.font = 'bold 22px "JetBrains Mono", monospace';
  ctx.fillText(element, 290, 92);
  ctx.fillStyle = '#94a3b8';
  ctx.font = '12px sans-serif';
  ctx.fillText('RESONANCE LINE & ELEMENT', 292, 115);

  // Calibration curve graph
  ctx.strokeStyle = '#f59e0b';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(35, 230);
  ctx.lineTo(230, 150);
  ctx.stroke();

  // Calibration standards points
  const stdPoints = [
    [35, 230],
    [80, 212],
    [130, 190],
    [180, 170],
    [230, 150]
  ];
  stdPoints.forEach(([sx, sy]) => {
    ctx.fillStyle = '#ef4444';
    ctx.beginPath();
    ctx.arc(sx, sy, 4, 0, Math.PI * 2);
    ctx.fill();
  });
  ctx.fillStyle = '#cbd5e1';
  ctx.font = '10px monospace';
  ctx.fillText('Linear Fit R² = 0.9998', 40, 142);

  // Gas Flow Status Box
  ctx.fillStyle = 'rgba(255, 255, 255, 0.08)';
  ctx.fillRect(270, 140, 226, 68);
  ctx.fillStyle = '#38bdf8';
  ctx.font = 'bold 12px monospace';
  ctx.fillText(`GAS: ${flameType}`, 282, 162);
  ctx.fillStyle = '#94a3b8';
  ctx.font = '11px monospace';
  ctx.fillText('AIR: 10.0 L/min | C2H2: 2.2 L/min', 282, 182);
  ctx.fillText('CORRECTION: ZEEMAN ON', 282, 198);

  // Footer status
  ctx.fillStyle = '#64748b';
  ctx.font = '10px monospace';
  ctx.fillText('HCL TURRET POS: 02 (Pb) | NEBULIZER: Pt-Rh | SLIT: 0.2 nm', 30, 250);

  return canvas;
}

export function buildRealisticAas(accentColorHex: string = '#f59e0b'): Aas3DAssembly {
  const group = new THREE.Group();
  const ledMaterials: THREE.MeshStandardMaterial[] = [];
  const interactiveMeshes: { mesh: THREE.Object3D; nameEn: string; nameAr: string; componentId?: string }[] = [];
  const liquidMaterials: THREE.MeshPhysicalMaterial[] = [];
  const hclLampMaterials: THREE.MeshStandardMaterial[] = [];

  const metalCanvas = createBrushedMetalCanvas();
  const metalTexture = new THREE.CanvasTexture(metalCanvas);
  metalTexture.wrapS = THREE.RepeatWrapping;
  metalTexture.wrapT = THREE.RepeatWrapping;
  metalTexture.repeat.set(2, 2);

  const chassisMat = new THREE.MeshStandardMaterial({
    color: 0x1e293b,
    roughness: 0.35,
    metalness: 0.3,
  });

  const burnerChamberMat = new THREE.MeshStandardMaterial({
    color: 0x0f172a,
    roughness: 0.45,
    metalness: 0.6,
  });

  const titaniumMat = new THREE.MeshStandardMaterial({
    color: 0x94a3b8,
    map: metalTexture,
    roughness: 0.28,
    metalness: 0.9,
  });

  const flameGlowMat = new THREE.MeshStandardMaterial({
    color: 0x60a5fa,
    emissive: 0x2563eb,
    emissiveIntensity: 2.5,
    transparent: true,
    opacity: 0.85,
  });

  const flameTipMat = new THREE.MeshStandardMaterial({
    color: 0xf59e0b,
    emissive: 0xd97706,
    emissiveIntensity: 2.0,
    transparent: true,
    opacity: 0.8,
  });

  const hclDischargeMat = new THREE.MeshStandardMaterial({
    color: 0x38bdf8,
    emissive: 0x0284c7,
    emissiveIntensity: 2.2,
  });
  hclLampMaterials.push(hclDischargeMat);

  const ledAmber = new THREE.MeshStandardMaterial({
    color: 0xf59e0b,
    emissive: 0xf59e0b,
    emissiveIntensity: 1.8,
  });
  ledMaterials.push(ledAmber);

  const ledGreen = new THREE.MeshStandardMaterial({
    color: 0x10b981,
    emissive: 0x10b981,
    emissiveIntensity: 1.6,
  });
  ledMaterials.push(ledGreen);

  // 1. MAIN AAS BODY CHASSIS
  const width = 2.5;
  const height = 1.1;
  const depth = 1.6;

  const mainBody = new THREE.Mesh(
    new THREE.BoxGeometry(width, height, depth),
    chassisMat
  );
  mainBody.position.set(0, 0, 0);
  mainBody.castShadow = true;
  mainBody.receiveShadow = true;
  group.add(mainBody);
  interactiveMeshes.push({
    mesh: mainBody,
    nameEn: 'Atomic Absorption Mainframe',
    nameAr: 'هيكل جهاز الامتصاص الذري الرئيسي',
  });

  // Exhaust Chimney Cowl on top (for flame heat & combustion gases)
  const chimneyBase = new THREE.Mesh(
    new THREE.CylinderGeometry(0.22, 0.26, 0.45, 12),
    titaniumMat
  );
  chimneyBase.position.set(0, height / 2 + 0.22, -0.1);
  group.add(chimneyBase);

  const chimneyCowl = new THREE.Mesh(
    new THREE.ConeGeometry(0.35, 0.25, 24),
    titaniumMat
  );
  chimneyCowl.position.set(0, height / 2 + 0.55, -0.1);
  group.add(chimneyCowl);

  // 2. HOLLOW CATHODE LAMP (HCL) CAROUSEL TURRET (Left Section)
  const turretBay = new THREE.Mesh(
    new THREE.BoxGeometry(0.7, 0.8, 0.7),
    burnerChamberMat
  );
  turretBay.position.set(-0.82, 0.05, 0);
  group.add(turretBay);
  interactiveMeshes.push({
    mesh: turretBay,
    nameEn: 'Hollow Cathode Lamp (HCL) Carousel',
    nameAr: 'برج مصابيح المهبط المجوف الدوار',
    componentId: 'aas_hcl_turret',
  });

  // Revolving Carousel Disc
  const carouselDisc = new THREE.Mesh(
    new THREE.CylinderGeometry(0.26, 0.26, 0.05, 12),
    titaniumMat
  );
  carouselDisc.position.set(-0.82, 0.32, 0);
  group.add(carouselDisc);

  // 6 Radial Hollow Cathode Lamps on the Turret
  for (let i = 0; i < 6; i++) {
    const angle = (i * Math.PI * 2) / 6;
    const lx = -0.82 + Math.cos(angle) * 0.18;
    const lz = Math.sin(angle) * 0.18;

    const lampGlass = new THREE.Mesh(
      new THREE.CylinderGeometry(0.045, 0.045, 0.35, 16),
      new THREE.MeshPhysicalMaterial({
        color: 0xffffff,
        transparent: true,
        opacity: 0.4,
        roughness: 0.05,
        transmission: 0.9,
      })
    );
    lampGlass.position.set(lx, 0.15, lz);
    group.add(lampGlass);

    // Active emitting cathode core on position 0
    if (i === 0) {
      const activeCathode = new THREE.Mesh(
        new THREE.CylinderGeometry(0.015, 0.015, 0.12, 12),
        hclDischargeMat
      );
      activeCathode.position.set(lx, 0.15, lz);
      group.add(activeCathode);
    } else {
      const coldCathode = new THREE.Mesh(
        new THREE.CylinderGeometry(0.015, 0.015, 0.12, 12),
        titaniumMat
      );
      coldCathode.position.set(lx, 0.15, lz);
      group.add(coldCathode);
    }
  }

  // 3. FLAME BURNER COMPARTMENT (Center Cavity with Titanium Burner Head)
  const burnerChamber = new THREE.Mesh(
    new THREE.BoxGeometry(0.75, 0.75, 0.8),
    burnerChamberMat
  );
  burnerChamber.position.set(0, 0.05, 0);
  group.add(burnerChamber);
  interactiveMeshes.push({
    mesh: burnerChamber,
    nameEn: 'Titanium Burner Head & Flame Zone',
    nameAr: 'حارق التيتانيوم ومنطقة الشعلة الذرية',
    componentId: 'aas_flame_atomizer',
  });

  // Solid Titanium Burner Head (10 cm slot)
  const burnerHead = new THREE.Mesh(
    new THREE.BoxGeometry(0.5, 0.08, 0.12),
    titaniumMat
  );
  burnerHead.position.set(0, 0.02, 0);
  group.add(burnerHead);

  // Flame Slot
  const burnerSlot = new THREE.Mesh(
    new THREE.BoxGeometry(0.42, 0.02, 0.015),
    new THREE.MeshStandardMaterial({ color: 0x020617 })
  );
  burnerSlot.position.set(0, 0.065, 0);
  group.add(burnerSlot);

  // Realistic Laminar AAS Flame (Inner blue cone + Outer amber mantle)
  const flameCore = new THREE.Mesh(
    new THREE.BoxGeometry(0.38, 0.18, 0.03),
    flameGlowMat
  );
  flameCore.position.set(0, 0.17, 0);
  group.add(flameCore);

  const flameMantle = new THREE.Mesh(
    new THREE.BoxGeometry(0.4, 0.28, 0.05),
    flameTipMat
  );
  flameMantle.position.set(0, 0.24, 0);
  group.add(flameMantle);

  // Nebulizer Spray Chamber under the burner
  const sprayChamber = new THREE.Mesh(
    new THREE.CylinderGeometry(0.12, 0.14, 0.35, 12),
    new THREE.MeshStandardMaterial({ color: 0x475569, roughness: 0.3, metalness: 0.5 })
  );
  sprayChamber.position.set(0, -0.25, 0);
  group.add(sprayChamber);

  // Sample capillary feed tube
  const feedTube = new THREE.Mesh(
    new THREE.CylinderGeometry(0.008, 0.008, 0.45, 8),
    new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.2 })
  );
  feedTube.rotation.z = Math.PI / 4;
  feedTube.position.set(0.18, -0.35, 0.18);
  group.add(feedTube);

  // 4. FRONT TOUCHSCREEN INTERFACE WITH AAS CALIBRATION
  const screenCanvas = createAasScreenCanvas();
  const screenTexture = new THREE.CanvasTexture(screenCanvas);
  screenTexture.generateMipmaps = true;

  const screenBezel = new THREE.Mesh(
    new THREE.BoxGeometry(0.9, 0.65, 0.06),
    chassisMat
  );
  screenBezel.position.set(0.75, 0.15, 0.45);
  screenBezel.rotation.x = -0.28;
  group.add(screenBezel);

  const screenDisplay = new THREE.Mesh(
    new THREE.PlaneGeometry(0.82, 0.55),
    new THREE.MeshStandardMaterial({
      map: screenTexture,
      roughness: 0.15,
      metalness: 0.1,
    })
  );
  screenDisplay.position.set(0.75, 0.155, 0.485);
  screenDisplay.rotation.x = -0.28;
  group.add(screenDisplay);
  interactiveMeshes.push({
    mesh: screenDisplay,
    nameEn: 'AAS Data Workstation & Calibration',
    nameAr: 'محطة بيانات ومعايرة الامتصاص الذري',
    componentId: 'aas_workstation',
  });

  // Flame Ignition / Gas Control Valves
  const gasKnobAir = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.04, 16), ledGreen);
  gasKnobAir.rotation.x = Math.PI / 2;
  gasKnobAir.position.set(0.45, -0.28, 0.81);
  group.add(gasKnobAir);

  const gasKnobC2H2 = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.04, 16), ledAmber);
  gasKnobC2H2.rotation.x = Math.PI / 2;
  gasKnobC2H2.position.set(0.6, -0.28, 0.81);
  group.add(gasKnobC2H2);

  const igniteBtn = new THREE.Mesh(
    new THREE.CylinderGeometry(0.045, 0.045, 0.04, 16),
    new THREE.MeshStandardMaterial({ color: 0xef4444, roughness: 0.2 })
  );
  igniteBtn.rotation.x = Math.PI / 2;
  igniteBtn.position.set(0.85, -0.28, 0.81);
  group.add(igniteBtn);

  return {
    group,
    ledMaterials,
    interactiveMeshes,
    liquidMaterials,
    flameMaterial: flameGlowMat,
    hclLampMaterials,
  };
}
