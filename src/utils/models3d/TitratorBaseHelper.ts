import * as THREE from 'three';

export interface TitratorMaterialSet {
  body: THREE.MeshStandardMaterial;
  navy: THREE.MeshStandardMaterial;
  slate: THREE.MeshStandardMaterial;
  steel: THREE.MeshStandardMaterial;
  teal: THREE.MeshStandardMaterial;
  blue: THREE.MeshStandardMaterial;
  amber: THREE.MeshStandardMaterial;
  glass: THREE.MeshStandardMaterial;
  amberGlass: THREE.MeshStandardMaterial;
  rubber: THREE.MeshStandardMaterial;
}

/**
 * Lightweight shared geometry/material helper for the titration instrument family.
 * Uses simple `transparent + opacity` glass (no heavy `transmission` render passes)
 * for smooth mobile demand rendering and clean `dispose()`.
 */
export function createTitratorMaterials(): TitratorMaterialSet {
  return {
    body: new THREE.MeshStandardMaterial({ color: 0xe6ecf2, roughness: 0.38, metalness: 0.14 }),
    navy: new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.46, metalness: 0.3 }),
    slate: new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.48, metalness: 0.36 }),
    steel: new THREE.MeshStandardMaterial({ color: 0xd4dde8, roughness: 0.2, metalness: 0.9 }),
    teal: new THREE.MeshStandardMaterial({ color: 0x0d9488, roughness: 0.3, metalness: 0.24 }),
    blue: new THREE.MeshStandardMaterial({ color: 0x0284c7, roughness: 0.3, metalness: 0.24 }),
    amber: new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.32, metalness: 0.28 }),
    glass: new THREE.MeshStandardMaterial({
      color: 0xdbeafe,
      transparent: true,
      opacity: 0.32,
      roughness: 0.08,
      metalness: 0.06,
      depthWrite: false,
      side: THREE.DoubleSide,
    }),
    amberGlass: new THREE.MeshStandardMaterial({
      color: 0x92400e,
      transparent: true,
      opacity: 0.78,
      roughness: 0.16,
      metalness: 0.08,
    }),
    rubber: new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.9 }),
  };
}

/**
 * Shared benchtop controller chassis + integrated magnetic stirrer stand grounded at y = 0.
 */
export function createTitratorBaseGroup(
  mats: TitratorMaterialSet,
  accentMat: THREE.MeshStandardMaterial
): THREE.Group {
  const group = new THREE.Group();
  const footH = 0.045;
  const footGeo = new THREE.CylinderGeometry(0.058, 0.066, footH, 12);
  [
    [-0.86, -0.40],
    [0.86, -0.40],
    [-0.86, 0.40],
    [0.86, 0.40],
  ].forEach(([fx, fz]) => {
    const f = new THREE.Mesh(footGeo, mats.rubber);
    f.position.set(fx, footH / 2, fz);
    group.add(f);
  });

  const plinth = new THREE.Mesh(new THREE.BoxGeometry(1.96, 0.20, 1.02), mats.body);
  plinth.position.set(0, footH + 0.10, 0);
  const rearHousing = new THREE.Mesh(new THREE.BoxGeometry(1.90, 0.28, 0.38), mats.navy);
  rearHousing.position.set(0, footH + 0.34, -0.30);

  // Circular magnetic stirrer pad on center-front deck
  const stirrerPad = new THREE.Mesh(
    new THREE.CylinderGeometry(0.28, 0.29, 0.036, 22),
    mats.slate
  );
  stirrerPad.position.set(-0.04, footH + 0.215, 0.14);

  // Vertical stainless electrode stand rod rising behind stirrer
  const standRod = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.92, 12), mats.steel);
  standRod.position.set(-0.04, footH + 0.66, -0.22);

  // Side accent signature bands differentiating potentiometric / conductometric / photometric
  const sideGeo = new THREE.BoxGeometry(0.024, 0.16, 0.92);
  const trimL = new THREE.Mesh(sideGeo, accentMat);
  trimL.position.set(-0.99, footH + 0.10, 0);
  const trimR = new THREE.Mesh(sideGeo, accentMat);
  trimR.position.set(0.99, footH + 0.10, 0);

  group.add(plinth, rearHousing, stirrerPad, standRod, trimL, trimR);
  return group;
}

/**
 * Shared motorized burette dosing drive + glass cylinder + amber reagent bottle.
 */
export function createDosingBuretteGroup(
  mats: TitratorMaterialSet,
  accentMat: THREE.MeshStandardMaterial
): THREE.Group {
  const group = new THREE.Group();
  const bx = -0.66;
  const deckY = 0.245;

  const driveBox = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.56, 0.44), mats.navy);
  driveBox.position.set(bx, deckY + 0.28, -0.02);
  const accentBand = new THREE.Mesh(new THREE.BoxGeometry(0.44, 0.042, 0.46), accentMat);
  accentBand.position.set(bx, deckY + 0.46, -0.02);

  // Graduated glass burette cylinder mounted on front face of dosing drive
  const barrel = new THREE.Mesh(new THREE.CylinderGeometry(0.068, 0.068, 0.42, 16), mats.glass);
  barrel.position.set(bx, deckY + 0.34, 0.24);
  const piston = new THREE.Mesh(new THREE.CylinderGeometry(0.056, 0.056, 0.08, 14), accentMat);
  piston.position.set(bx, deckY + 0.24, 0.24);
  const valveTop = new THREE.Mesh(new THREE.CylinderGeometry(0.072, 0.072, 0.06, 14), mats.steel);
  valveTop.position.set(bx, deckY + 0.56, 0.24);

  // Amber glass reagent bottle seated behind/left of drive
  const bottle = new THREE.Mesh(
    new THREE.CylinderGeometry(0.14, 0.145, 0.36, 18),
    mats.amberGlass
  );
  bottle.position.set(bx - 0.14, deckY + 0.18, -0.34);
  const neck = new THREE.Mesh(
    new THREE.CylinderGeometry(0.052, 0.062, 0.09, 12),
    mats.amberGlass
  );
  neck.position.set(bx - 0.14, deckY + 0.40, -0.34);
  const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.058, 0.058, 0.045, 12), accentMat);
  cap.position.set(bx - 0.14, deckY + 0.455, -0.34);

  // Transfer tube arching toward beaker dosing tip
  const tubeCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(bx + 0.04, deckY + 0.56, 0.24),
    new THREE.Vector3(-0.36, deckY + 0.78, 0.18),
    new THREE.Vector3(-0.12, deckY + 0.66, 0.14),
  ]);
  const tube = new THREE.Mesh(new THREE.TubeGeometry(tubeCurve, 12, 0.01, 6, false), mats.glass);

  group.add(driveBox, accentBand, barrel, piston, valveTop, bottle, neck, cap, tube);
  return group;
}

/**
 * Shared glass titration beaker + liquid volume + white PTFE magnetic stir bar.
 */
export function createTitrationBeakerGroup(
  mats: TitratorMaterialSet,
  liquidColorHex = 0xbae6fd
): THREE.Group {
  const group = new THREE.Group();
  const cx = -0.04;
  const cz = 0.14;
  const deckY = 0.28;

  const beaker = new THREE.Mesh(
    new THREE.CylinderGeometry(0.19, 0.185, 0.34, 22, 1, true),
    mats.glass
  );
  beaker.position.set(cx, deckY + 0.17, cz);
  const beakerRim = new THREE.Mesh(new THREE.TorusGeometry(0.19, 0.012, 8, 24), mats.glass);
  beakerRim.rotation.x = Math.PI / 2;
  beakerRim.position.set(cx, deckY + 0.34, cz);
  const liquid = new THREE.Mesh(
    new THREE.CylinderGeometry(0.178, 0.176, 0.21, 20),
    new THREE.MeshStandardMaterial({
      color: liquidColorHex,
      transparent: true,
      opacity: 0.44,
      roughness: 0.12,
      depthWrite: false,
    })
  );
  liquid.position.set(cx, deckY + 0.11, cz);

  // White PTFE magnetic stir bar resting horizontally at beaker bottom
  const stirBar = new THREE.Mesh(
    new THREE.CylinderGeometry(0.018, 0.018, 0.14, 10),
    new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.3 })
  );
  stirBar.rotation.z = Math.PI / 2;
  stirBar.rotation.y = 0.35;
  stirBar.position.set(cx, deckY + 0.025, cz);

  group.add(beaker, beakerRim, liquid, stirBar);
  return group;
}

export interface TitratorScreenOptions {
  title: string;
  reading: string;
  subtitle: string;
  accentHex: string;
  curveType: 'potentiometric' | 'conductometric' | 'photometric' | 'burette';
}

/**
 * Generates crisp SRGB CanvasTexture screens with real scientific titration curve shapes.
 */
export function createTitratorScreenTexture(opts: TitratorScreenOptions): THREE.CanvasTexture {
  const { title, reading, subtitle, accentHex, curveType } = opts;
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
    ctx.font = 'bold 42px ui-monospace, monospace';
    ctx.fillText(reading, 44, curveType === 'burette' ? 110 : 100);

    if (curveType !== 'burette') {
      ctx.beginPath();
      ctx.strokeStyle = accentHex;
      ctx.lineWidth = 4;
      for (let i = 0; i <= 32; i++) {
        const t = i / 32;
        const px = 310 + t * 172;
        let py = 120;
        if (curveType === 'potentiometric') {
          // Classic S-shaped equivalence point curve
          py = 134 - 84 / (1 + Math.exp(-(t - 0.52) * 14));
        } else if (curveType === 'conductometric') {
          // Classic V-shaped conductometric curve
          py = 134 - Math.abs(t - 0.5) * 148;
        } else {
          // Sharp photometric step drop at endpoint
          py = 52 + 80 / (1 + Math.exp(-(t - 0.55) * 18));
        }
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.stroke();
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
