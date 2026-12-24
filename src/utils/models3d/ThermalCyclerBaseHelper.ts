import * as THREE from 'three';

/**
 * Lightweight shared geometry & CanvasTexture helper for 96-well Peltier thermal cyclers
 * (reused across generic_pcr_thermal_cycler and generic_qpcr_cycler while keeping lids,
 * optics, displays, and explode vectors distinctly styled per instrument).
 */
export function create96WellBlockTexture(options: {
  gradientHeatTint?: boolean;
  opticalClear?: boolean;
}): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 384;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    if (options.gradientHeatTint) {
      const grad = ctx.createLinearGradient(0, 0, 384, 0);
      grad.addColorStop(0, '#3b82f6');
      grad.addColorStop(0.5, '#eab308');
      grad.addColorStop(1, '#ef4444');
      ctx.fillStyle = grad;
    } else if (options.opticalClear) {
      ctx.fillStyle = '#0f2942';
    } else {
      ctx.fillStyle = '#cbd5e1';
    }
    ctx.fillRect(0, 0, 384, 256);

    const cols = 12;
    const rows = 8;
    const padX = 24;
    const padY = 22;
    const stepX = (384 - padX * 2) / (cols - 1);
    const stepY = (256 - padY * 2) / (rows - 1);

    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const x = padX + c * stepX;
        const y = padY + r * stepY;
        ctx.fillStyle = options.opticalClear
          ? (r + c) % 4 === 0
            ? '#38bdf8'
            : '#67e8f9'
          : '#1e293b';
        ctx.beginPath();
        ctx.arc(x, y, 8.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = options.opticalClear ? '#e0f2fe' : '#64748b';
        ctx.lineWidth = 1.6;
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

/**
 * Adds a row of Peltier thermoelectric element wafers and optional heatsink ribs
 * inside the supplied group at the specified center Y height.
 */
export function buildPeltierArrayGroup(options: {
  width: number;
  depth: number;
  y: number;
  zOffset?: number;
  ceramicHex?: string;
  leadHex?: string;
}): THREE.Group {
  const group = new THREE.Group();
  const z = options.zOffset ?? 0;
  const ceramicMat = new THREE.MeshStandardMaterial({
    color: options.ceramicHex ?? '#e2e8f0',
    roughness: 0.35,
    metalness: 0.12,
  });
  const leadMat = new THREE.MeshStandardMaterial({
    color: options.leadHex ?? '#0d9488',
    roughness: 0.38,
    metalness: 0.35,
  });

  const cols = 3;
  const rows = 2;
  const padW = (options.width - 0.04) / cols;
  const padD = (options.depth - 0.04) / rows;
  const waferGeo = new THREE.BoxGeometry(padW * 0.86, 0.018, padD * 0.84);
  const rimGeo = new THREE.BoxGeometry(padW * 0.92, 0.008, padD * 0.90);

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const px = -options.width / 2 + 0.02 + padW * (c + 0.5);
      const pz = z - options.depth / 2 + 0.02 + padD * (r + 0.5);
      const wafer = new THREE.Mesh(waferGeo, ceramicMat);
      wafer.position.set(px, options.y, pz);
      const rim = new THREE.Mesh(rimGeo, leadMat);
      rim.position.set(px, options.y - 0.011, pz);
      group.add(wafer, rim);
    }
  }
  return group;
}

/**
 * Adds simple front/side cooling louver vents onto a housing group.
 */
export function buildCoolingLouvers(options: {
  x: number;
  yStart: number;
  z: number;
  width: number;
  count: number;
  spacingY: number;
  rotateY?: number;
  colorHex?: string;
}): THREE.Group {
  const group = new THREE.Group();
  const mat = new THREE.MeshStandardMaterial({
    color: options.colorHex ?? '#0f172a',
    roughness: 0.65,
    metalness: 0.3,
  });
  const geo = new THREE.BoxGeometry(options.width, 0.011, 0.012);
  for (let i = 0; i < options.count; i++) {
    const slot = new THREE.Mesh(geo, mat);
    slot.position.set(options.x, options.yStart + i * options.spacingY, options.z);
    if (options.rotateY) slot.rotation.y = options.rotateY;
    group.add(slot);
  }
  return group;
}
