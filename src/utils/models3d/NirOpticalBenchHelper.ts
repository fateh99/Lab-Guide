import * as THREE from 'three';

export interface NirSharedMaterials {
  body: THREE.MeshStandardMaterial;
  navy: THREE.MeshStandardMaterial;
  slate: THREE.MeshStandardMaterial;
  steel: THREE.MeshStandardMaterial;
  teal: THREE.MeshStandardMaterial;
  amber: THREE.MeshStandardMaterial;
  rubber: THREE.MeshStandardMaterial;
  glass: THREE.MeshStandardMaterial;
}

/**
 * Lightweight shared optical helper for the two NIR analyzers (FT-NIR Food & NIR Octane/Cetane).
 * Keeps mobile bundle cost tiny while allowing completely distinct exterior silhouettes and workflows.
 */
export function createNirMaterials(): NirSharedMaterials {
  return {
    body: new THREE.MeshStandardMaterial({ color: 0xeef2f6, roughness: 0.34, metalness: 0.12 }),
    navy: new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.44, metalness: 0.3 }),
    slate: new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.48, metalness: 0.38 }),
    steel: new THREE.MeshStandardMaterial({ color: 0xd4dde8, roughness: 0.18, metalness: 0.9 }),
    teal: new THREE.MeshStandardMaterial({ color: 0x0d9488, roughness: 0.28, metalness: 0.24 }),
    amber: new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.32, metalness: 0.26 }),
    rubber: new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.92 }),
    glass: new THREE.MeshStandardMaterial({
      color: 0xdbeafe,
      transparent: true,
      opacity: 0.34,
      roughness: 0.08,
      depthWrite: false,
      side: THREE.DoubleSide,
    }),
  };
}

export interface NirScreenOptions {
  header: string;
  primary: string;
  secondary: string;
  footer: string;
  accentHex: string;
  drawSpectrum?: boolean;
}

export function createNirDisplayTexture(opts: NirScreenOptions): THREE.CanvasTexture {
  const { header, primary, secondary, footer, accentHex, drawSpectrum = true } = opts;
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 240;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#07131e';
    ctx.fillRect(0, 0, 512, 240);
    ctx.strokeStyle = accentHex;
    ctx.lineWidth = 4;
    ctx.strokeRect(8, 8, 496, 224);
    ctx.fillStyle = accentHex;
    ctx.fillRect(18, 18, 12, 204);

    ctx.fillStyle = '#94a3b8';
    ctx.font = 'bold 20px ui-monospace, monospace';
    ctx.fillText(header, 44, 46);

    ctx.fillStyle = '#f8fafc';
    ctx.font = 'bold 42px ui-monospace, monospace';
    ctx.fillText(primary, 44, 106);

    ctx.fillStyle = '#cbd5e1';
    ctx.font = 'bold 22px ui-monospace, monospace';
    ctx.fillText(secondary, 44, 146);

    if (drawSpectrum) {
      ctx.beginPath();
      ctx.strokeStyle = accentHex;
      ctx.lineWidth = 4;
      ctx.moveTo(44, 190);
      ctx.lineTo(118, 182);
      ctx.lineTo(154, 158);
      ctx.lineTo(192, 186);
      ctx.lineTo(256, 166);
      ctx.lineTo(318, 188);
      ctx.lineTo(378, 152);
      ctx.lineTo(426, 182);
      ctx.lineTo(476, 178);
      ctx.stroke();
    }

    ctx.fillStyle = '#94a3b8';
    ctx.font = '600 17px ui-monospace, monospace';
    ctx.fillText(footer, 44, 218);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  return tex;
}

/**
 * Shared internal halogen/tungsten NIR source assembly with collimation lens & subtle emissive core (no Bloom).
 */
export function createNirLightSourceModule(
  mats: NirSharedMaterials,
  x: number,
  y: number,
  z: number,
  dualLamp = false
): THREE.Group {
  const g = new THREE.Group();
  const block = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.22, 0.26), mats.slate);
  block.position.set(x, y, z);
  const lensMat = new THREE.MeshStandardMaterial({
    color: 0xfde68a,
    emissive: 0xf59e0b,
    emissiveIntensity: 0.48,
    roughness: 0.14,
  });

  if (dualLamp) {
    [-0.06, 0.06].forEach((oz) => {
      const tube = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.04, 0.12, 14), mats.steel);
      tube.rotation.z = Math.PI / 2;
      tube.position.set(x + 0.14, y, z + oz);
      const lens = new THREE.Mesh(new THREE.SphereGeometry(0.028, 10, 10), lensMat);
      lens.position.set(x + 0.195, y, z + oz);
      g.add(tube, lens);
    });
  } else {
    const splitter = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.075, 0.10, 16), mats.steel);
    splitter.rotation.z = Math.PI / 2;
    splitter.position.set(x + 0.14, y, z);
    const lens = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.02, 14), lensMat);
    lens.rotation.z = Math.PI / 2;
    lens.position.set(x + 0.195, y, z);
    g.add(splitter, lens);
  }
  const fin = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.18, 0.22), mats.amber);
  fin.position.set(x - 0.135, y, z);
  g.add(block, fin);
  return g;
}

/**
 * Shared internal detector / fixed-grating spectrograph sub-assembly.
 */
export function createNirDetectorModule(
  mats: NirSharedMaterials,
  accentMat: THREE.MeshStandardMaterial,
  x: number,
  y: number,
  z: number,
  isArraySpectrograph = false
): THREE.Group {
  const g = new THREE.Group();
  const housing = new THREE.Mesh(
    new THREE.BoxGeometry(isArraySpectrograph ? 0.26 : 0.22, 0.22, 0.24),
    mats.navy
  );
  housing.position.set(x, y, z);
  const pcb = new THREE.Mesh(
    new THREE.BoxGeometry(0.026, 0.16, 0.19),
    new THREE.MeshStandardMaterial({ color: 0x0f766e, roughness: 0.48, metalness: 0.2 })
  );
  pcb.position.set(x + (isArraySpectrograph ? 0.135 : 0.115), y, z);
  const opticCan = new THREE.Mesh(new THREE.CylinderGeometry(0.056, 0.06, 0.09, 16), mats.steel);
  opticCan.rotation.z = Math.PI / 2;
  opticCan.position.set(x - 0.135, y, z);
  const band = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.036, 0.25), accentMat);
  band.position.set(x, y + 0.11, z);
  g.add(housing, pcb, opticCan, band);
  return g;
}
