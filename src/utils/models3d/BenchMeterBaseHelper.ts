import * as THREE from 'three';

export interface BenchMeterMaterials {
  body: THREE.MeshStandardMaterial;
  navy: THREE.MeshStandardMaterial;
  slate: THREE.MeshStandardMaterial;
  steel: THREE.MeshStandardMaterial;
  teal: THREE.MeshStandardMaterial;
  indigo: THREE.MeshStandardMaterial;
  aqua: THREE.MeshStandardMaterial;
  amber: THREE.MeshStandardMaterial;
  marine: THREE.MeshStandardMaterial;
  glass: THREE.MeshStandardMaterial;
  rubber: THREE.MeshStandardMaterial;
}

/**
 * Lightweight shared material set for electrochemical benchtop meters.
 * Uses simple `transparent + opacity` glass (no `transmission`) for fast mobile demand rendering.
 */
export function createBenchMeterMaterials(): BenchMeterMaterials {
  return {
    body: new THREE.MeshStandardMaterial({ color: 0xeaf0f5, roughness: 0.36, metalness: 0.14 }),
    navy: new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.44, metalness: 0.28 }),
    slate: new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.48, metalness: 0.36 }),
    steel: new THREE.MeshStandardMaterial({ color: 0xd4dde8, roughness: 0.18, metalness: 0.9 }),
    teal: new THREE.MeshStandardMaterial({ color: 0x0d9488, roughness: 0.3, metalness: 0.24 }),
    indigo: new THREE.MeshStandardMaterial({ color: 0x312e81, roughness: 0.4, metalness: 0.32 }),
    aqua: new THREE.MeshStandardMaterial({ color: 0x06b6d4, roughness: 0.28, metalness: 0.24 }),
    amber: new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.32, metalness: 0.28 }),
    marine: new THREE.MeshStandardMaterial({ color: 0x0c4a6e, roughness: 0.4, metalness: 0.32 }),
    glass: new THREE.MeshStandardMaterial({
      color: 0xdbeafe,
      transparent: true,
      opacity: 0.32,
      roughness: 0.08,
      depthWrite: false,
      side: THREE.DoubleSide,
    }),
    rubber: new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.92 }),
  };
}

export interface BenchMeterScreenOptions {
  title: string;
  reading: string;
  subtitle: string;
  accentHex: string;
  drawMiniLine?: boolean;
}

export function createBenchMeterScreenTexture(opts: BenchMeterScreenOptions): THREE.CanvasTexture {
  const { title, reading, subtitle, accentHex, drawMiniLine = false } = opts;
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 176;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#07111d';
    ctx.fillRect(0, 0, 512, 176);
    ctx.strokeStyle = accentHex;
    ctx.lineWidth = 4;
    ctx.strokeRect(8, 8, 496, 160);
    ctx.fillStyle = accentHex;
    ctx.fillRect(20, 22, 10, 132);
    ctx.fillStyle = '#94a3b8';
    ctx.font = 'bold 20px ui-monospace, monospace';
    ctx.fillText(title, 44, 48);
    ctx.fillStyle = '#f8fafc';
    ctx.font = 'bold 48px ui-monospace, monospace';
    ctx.fillText(reading, 44, 106);
    if (drawMiniLine) {
      ctx.beginPath();
      ctx.strokeStyle = '#fbbf24';
      ctx.lineWidth = 4;
      ctx.moveTo(338, 126);
      ctx.lineTo(476, 56);
      ctx.stroke();
      ctx.fillStyle = '#f8fafc';
      [
        [366, 112],
        [406, 92],
        [446, 72],
      ].forEach(([px, py]) => {
        ctx.beginPath();
        ctx.arc(px, py, 5, 0, Math.PI * 2);
        ctx.fill();
      });
    }
    ctx.fillStyle = '#cbd5e1';
    ctx.font = '600 18px ui-monospace, monospace';
    ctx.fillText(subtitle, 44, 150);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  return tex;
}

/**
 * Shared angled benchtop meter console grounded strictly at y = 0.
 */
export function createBenchMeterConsole(
  mats: BenchMeterMaterials,
  primaryMat: THREE.MeshStandardMaterial,
  accentMat: THREE.MeshStandardMaterial,
  screenOpts: BenchMeterScreenOptions,
  includeStirrerPad = false
): THREE.Group {
  const group = new THREE.Group();
  const footH = 0.04;
  const footGeo = new THREE.CylinderGeometry(0.056, 0.064, footH, 12);
  [
    [-0.44, -0.34],
    [0.44, -0.34],
    [-0.44, 0.34],
    [0.44, 0.34],
  ].forEach(([fx, fz]) => {
    const f = new THREE.Mesh(footGeo, mats.rubber);
    f.position.set(fx, footH / 2, fz);
    group.add(f);
  });

  // Main angled console resting on left side (x: -0.26)
  const cx = -0.24;
  const basePlate = new THREE.Mesh(new THREE.BoxGeometry(1.06, 0.14, 0.88), primaryMat);
  basePlate.position.set(cx, footH + 0.07, 0);
  const wedgePivot = new THREE.Group();
  wedgePivot.position.set(cx, footH + 0.24, -0.02);
  wedgePivot.rotation.x = -0.52;
  const shell = new THREE.Mesh(new THREE.BoxGeometry(1.02, 0.44, 0.28), mats.navy);
  const screen = new THREE.Mesh(
    new THREE.PlaneGeometry(0.84, 0.28),
    new THREE.MeshBasicMaterial({ map: createBenchMeterScreenTexture(screenOpts) })
  );
  screen.position.set(0, 0.02, 0.144);
  wedgePivot.add(shell, screen);

  // Side accent trim bar
  const trimBar = new THREE.Mesh(new THREE.BoxGeometry(1.08, 0.032, 0.90), accentMat);
  trimBar.position.set(cx, footH + 0.135, 0);

  // Extended right base deck for electrode stand + vessel
  const rightDeck = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.08, 0.84), mats.slate);
  rightDeck.position.set(0.60, footH + 0.04, 0.02);

  if (includeStirrerPad) {
    const pad = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.25, 0.028, 22), mats.navy);
    pad.position.set(0.60, footH + 0.092, 0.10);
    const padRing = new THREE.Mesh(new THREE.TorusGeometry(0.24, 0.008, 6, 24), accentMat);
    padRing.rotation.x = Math.PI / 2;
    padRing.position.set(0.60, footH + 0.106, 0.10);
    group.add(pad, padRing);
  }

  group.add(basePlate, wedgePivot, trimBar, rightDeck);
  return group;
}

/**
 * Shared articulated side electrode arm + shielded cable looping cleanly from meter rear.
 */
export function createElectrodeArmGroup(
  mats: BenchMeterMaterials,
  accentMat: THREE.MeshStandardMaterial,
  dualHolder = false
): THREE.Group {
  const group = new THREE.Group();
  const basePost = new THREE.Mesh(new THREE.CylinderGeometry(0.034, 0.04, 0.12, 12), mats.navy);
  basePost.position.set(0.76, 0.18, -0.24);
  const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.86, 12), mats.steel);
  rod.position.set(0.76, 0.56, -0.24);
  const boom = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.055, 0.42), accentMat);
  boom.position.set(0.66, 0.90, -0.04);
  boom.rotation.y = 0.42;
  const clamp = new THREE.Mesh(
    new THREE.BoxGeometry(dualHolder ? 0.28 : 0.16, 0.06, 0.10),
    mats.navy
  );
  clamp.position.set(0.60, 0.88, 0.10);

  // Curved shielded cable linking electrode clamp to meter rear
  const cableCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0.60, 0.92, 0.10),
    new THREE.Vector3(0.32, 1.02, -0.18),
    new THREE.Vector3(0.12, 0.44, -0.34),
  ]);
  const cable = new THREE.Mesh(
    new THREE.TubeGeometry(cableCurve, 14, 0.012, 8, false),
    mats.rubber
  );
  group.add(basePost, rod, boom, clamp, cable);
  return group;
}

/**
 * Shared glass sample vessel + translucent liquid fill + optional PTFE stir bar.
 */
export function createSampleBeaker(
  mats: BenchMeterMaterials,
  liquidColorHex = 0xbae6fd,
  x = 0.60,
  z = 0.10,
  withStirBar = false
): THREE.Group {
  const group = new THREE.Group();
  const baseY = 0.12;
  const beaker = new THREE.Mesh(
    new THREE.CylinderGeometry(0.18, 0.175, 0.34, 22, 1, true),
    mats.glass
  );
  beaker.position.set(x, baseY + 0.17, z);
  const rim = new THREE.Mesh(new THREE.TorusGeometry(0.18, 0.011, 8, 24), mats.glass);
  rim.rotation.x = Math.PI / 2;
  rim.position.set(x, baseY + 0.34, z);
  const liq = new THREE.Mesh(
    new THREE.CylinderGeometry(0.168, 0.165, 0.21, 20),
    new THREE.MeshStandardMaterial({
      color: liquidColorHex,
      transparent: true,
      opacity: 0.45,
      roughness: 0.12,
      depthWrite: false,
    })
  );
  liq.position.set(x, baseY + 0.11, z);
  group.add(beaker, rim, liq);
  if (withStirBar) {
    const bar = new THREE.Mesh(
      new THREE.CylinderGeometry(0.015, 0.015, 0.13, 10),
      new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.3 })
    );
    bar.rotation.z = Math.PI / 2;
    bar.position.set(x, baseY + 0.025, z);
    group.add(bar);
  }
  return group;
}
