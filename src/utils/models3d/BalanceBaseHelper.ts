import * as THREE from 'three';

export interface BalanceMaterialSet {
  body: THREE.MeshStandardMaterial;
  navy: THREE.MeshStandardMaterial;
  slate: THREE.MeshStandardMaterial;
  steel: THREE.MeshStandardMaterial;
  brass: THREE.MeshStandardMaterial;
  teal: THREE.MeshStandardMaterial;
  amber: THREE.MeshStandardMaterial;
  glass: THREE.MeshStandardMaterial;
  rubber: THREE.MeshStandardMaterial;
}

/**
 * Lightweight shared material factories for the Lab Guide balance family.
 * Uses simple `transparent + opacity` glass (no heavy `transmission` render passes)
 * so rendering stays fast on mobile GPUs and disposes cleanly on unmount.
 */
export function createBalanceMaterials(): BalanceMaterialSet {
  return {
    body: new THREE.MeshStandardMaterial({ color: 0xebeef2, roughness: 0.36, metalness: 0.14 }),
    navy: new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.46, metalness: 0.3 }),
    slate: new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.48, metalness: 0.38 }),
    steel: new THREE.MeshStandardMaterial({ color: 0xd5dee8, roughness: 0.2, metalness: 0.9 }),
    brass: new THREE.MeshStandardMaterial({ color: 0xd4a44a, roughness: 0.26, metalness: 0.85 }),
    teal: new THREE.MeshStandardMaterial({ color: 0x0d9488, roughness: 0.3, metalness: 0.24 }),
    amber: new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.32, metalness: 0.28 }),
    glass: new THREE.MeshStandardMaterial({
      color: 0xdbeafe,
      transparent: true,
      opacity: 0.24,
      roughness: 0.08,
      metalness: 0.08,
      depthWrite: false,
      side: THREE.DoubleSide,
    }),
    rubber: new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.9, metalness: 0.04 }),
  };
}

/**
 * Adds 4 height-adjustable leveling feet grounded strictly at y = 0.
 */
export function addLevelingFeet(
  parent: THREE.Group,
  positions: Array<[number, number]>,
  footHeight: number,
  radius: number,
  rubberMat: THREE.MeshStandardMaterial,
  collarMat?: THREE.MeshStandardMaterial
): void {
  const footGeo = new THREE.CylinderGeometry(radius * 0.88, radius, footHeight, 14);
  const ringGeo = collarMat
    ? new THREE.CylinderGeometry(radius * 0.94, radius * 0.94, footHeight * 0.28, 14)
    : null;
  for (const [x, z] of positions) {
    const foot = new THREE.Mesh(footGeo, rubberMat);
    foot.position.set(x, footHeight / 2, z);
    parent.add(foot);
    if (ringGeo && collarMat) {
      const collar = new THREE.Mesh(ringGeo, collarMat);
      collar.position.set(x, footHeight * 0.86, z);
      parent.add(collar);
    }
  }
}

/**
 * Creates a small circular green spirit bubble level recessed on a balance front deck.
 */
export function addSpiritBubbleLevel(
  parent: THREE.Group,
  x: number,
  y: number,
  z: number,
  frameMat: THREE.MeshStandardMaterial
): void {
  const bezel = new THREE.Mesh(new THREE.CylinderGeometry(0.046, 0.048, 0.018, 16), frameMat);
  bezel.position.set(x, y, z);
  const fluid = new THREE.Mesh(
    new THREE.CylinderGeometry(0.036, 0.036, 0.02, 16),
    new THREE.MeshStandardMaterial({
      color: 0x86efac,
      emissive: 0x16a34a,
      emissiveIntensity: 0.35,
      roughness: 0.18,
    })
  );
  fluid.position.set(x, y + 0.002, z);
  const bubble = new THREE.Mesh(
    new THREE.SphereGeometry(0.012, 8, 8),
    new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.1 })
  );
  bubble.scale.set(1, 0.45, 1);
  bubble.position.set(x, y + 0.013, z);
  parent.add(bezel, fluid, bubble);
}

/**
 * Builds an internal EMFR / Load Cell block with copper coil and brass counterweight cylinder.
 */
export function createWeighCellGroup(
  materials: BalanceMaterialSet,
  scale = 1,
  includeInternalWeight = true
): THREE.Group {
  const group = new THREE.Group();
  const block = new THREE.Mesh(
    new THREE.BoxGeometry(0.38 * scale, 0.18 * scale, 0.32 * scale),
    materials.steel
  );
  const coil = new THREE.Mesh(
    new THREE.CylinderGeometry(0.09 * scale, 0.09 * scale, 0.11 * scale, 16),
    new THREE.MeshStandardMaterial({ color: 0xd97706, roughness: 0.3, metalness: 0.82 })
  );
  coil.position.set(0, 0.02 * scale, 0.04 * scale);
  const yoke = new THREE.Mesh(
    new THREE.BoxGeometry(0.42 * scale, 0.035 * scale, 0.16 * scale),
    materials.slate
  );
  yoke.position.set(0, 0.11 * scale, 0);
  group.add(block, coil, yoke);

  if (includeInternalWeight) {
    const calWeight = new THREE.Mesh(
      new THREE.CylinderGeometry(0.062 * scale, 0.062 * scale, 0.13 * scale, 16),
      materials.brass
    );
    calWeight.position.set(-0.24 * scale, 0.01 * scale, -0.06 * scale);
    const knob = new THREE.Mesh(
      new THREE.CylinderGeometry(0.024 * scale, 0.024 * scale, 0.04 * scale, 12),
      materials.brass
    );
    knob.position.set(-0.24 * scale, 0.09 * scale, -0.06 * scale);
    group.add(calWeight, knob);
  }

  return group;
}

export interface BalanceScreenOptions {
  title: string;
  reading: string;
  subtitle: string;
  accentHex?: string;
  drawDryingCurve?: boolean;
}

/**
 * Generates a crisp SRGB CanvasTexture readout shared by all four balance displays.
 */
export function createBalanceScreenTexture(opts: BalanceScreenOptions): THREE.CanvasTexture {
  const { title, reading, subtitle, accentHex = '#14b8a6', drawDryingCurve = false } = opts;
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
    ctx.font = 'bold 50px ui-monospace, monospace';
    ctx.fillText(reading, 44, drawDryingCurve ? 102 : 108);

    if (drawDryingCurve) {
      // Exponential moisture-loss curve on right half
      ctx.beginPath();
      ctx.strokeStyle = '#fbbf24';
      ctx.lineWidth = 4;
      for (let i = 0; i <= 24; i++) {
        const t = i / 24;
        const px = 315 + t * 160;
        const py = 54 + (1 - Math.exp(-t * 3.8)) * 70;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.stroke();
    }

    ctx.fillStyle = '#2dd4bf';
    ctx.font = '600 18px ui-monospace, monospace';
    ctx.fillText(subtitle, 44, 150);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  return tex;
}
