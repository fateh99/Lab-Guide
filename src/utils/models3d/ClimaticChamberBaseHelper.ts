import * as THREE from 'three';

export interface ChamberShellOptions {
  width: number;
  height: number;
  depth: number;
  wallThickness?: number;
  baseDeckHeight?: number;
  headerHeight?: number;
  footHeight?: number;
  bodyColor: number;
  linerColor: number;
  frameColor: number;
  accentColor: number;
  secondaryAccentColor?: number;
}

export interface ChamberShellResult {
  group: THREE.Group;
  footHeight: number;
  interiorBaseY: number;
  interiorHeight: number;
  interiorWidth: number;
  interiorDepth: number;
  headerCenterY: number;
  topY: number;
}

/**
 * Lightweight shared geometry builder for pharmaceutical stability & thermal chambers.
 * Constructs grounded leveling feet, insulated side/back walls, lower mechanical plinth,
 * upper header housing, and accent trims while letting each model define its own
 * distinct door, lighting, shelves, thermal/optical assemblies, and digital readout.
 */
export function buildClimaticChamberShell(opts: ChamberShellOptions): ChamberShellResult {
  const {
    width,
    height,
    depth,
    wallThickness = 0.065,
    baseDeckHeight = 0.22,
    headerHeight = 0.22,
    footHeight = 0.036,
    bodyColor,
    linerColor,
    frameColor,
    accentColor,
    secondaryAccentColor,
  } = opts;

  const group = new THREE.Group();

  const bodyMat = new THREE.MeshStandardMaterial({ color: bodyColor, roughness: 0.34, metalness: 0.14 });
  const linerMat = new THREE.MeshStandardMaterial({ color: linerColor, roughness: 0.28, metalness: 0.45 });
  const frameMat = new THREE.MeshStandardMaterial({ color: frameColor, roughness: 0.44, metalness: 0.32 });
  const accentMat = new THREE.MeshStandardMaterial({ color: accentColor, roughness: 0.28, metalness: 0.24 });
  const rubberMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.9 });

  const fx = width * 0.40;
  const fz = depth * 0.38;
  [
    [-fx, -fz],
    [fx, -fz],
    [-fx, fz],
    [fx, fz],
  ].forEach(([px, pz]) => {
    const foot = new THREE.Mesh(new THREE.CylinderGeometry(0.044, 0.054, footHeight, 12), rubberMat);
    foot.position.set(px, footHeight / 2, pz);
    group.add(foot);
  });

  // Lower mechanical plinth
  const basePlinth = new THREE.Mesh(new THREE.BoxGeometry(width, baseDeckHeight, depth), frameMat);
  basePlinth.position.set(0, footHeight + baseDeckHeight / 2, 0);
  group.add(basePlinth);

  const interiorBaseY = footHeight + baseDeckHeight;
  const interiorHeight = height - baseDeckHeight - headerHeight;
  const interiorWidth = width - wallThickness * 2;
  const interiorDepth = depth - wallThickness;

  // Left, right & back insulated walls
  const leftWall = new THREE.Mesh(new THREE.BoxGeometry(wallThickness, interiorHeight, depth), bodyMat);
  leftWall.position.set(-width / 2 + wallThickness / 2, interiorBaseY + interiorHeight / 2, 0);

  const rightWall = new THREE.Mesh(new THREE.BoxGeometry(wallThickness, interiorHeight, depth), bodyMat);
  rightWall.position.set(width / 2 - wallThickness / 2, interiorBaseY + interiorHeight / 2, 0);

  const backWall = new THREE.Mesh(
    new THREE.BoxGeometry(interiorWidth, interiorHeight, wallThickness),
    linerMat
  );
  backWall.position.set(0, interiorBaseY + interiorHeight / 2, -depth / 2 + wallThickness / 2);

  // Subtle floor liner plate
  const floorLiner = new THREE.Mesh(
    new THREE.BoxGeometry(interiorWidth, 0.02, interiorDepth),
    linerMat
  );
  floorLiner.position.set(0, interiorBaseY + 0.01, wallThickness / 2);

  // Upper header housing + trim cap
  const headerCenterY = interiorBaseY + interiorHeight + headerHeight / 2;
  const header = new THREE.Mesh(new THREE.BoxGeometry(width, headerHeight, depth), bodyMat);
  header.position.set(0, headerCenterY, 0);

  const topY = footHeight + height;
  const topCap = new THREE.Mesh(new THREE.BoxGeometry(width + 0.02, 0.036, depth + 0.02), frameMat);
  topCap.position.set(0, topY - 0.018, 0);

  // Horizontal accent band under header
  const trimBar = new THREE.Mesh(new THREE.BoxGeometry(width + 0.022, 0.026, depth + 0.022), accentMat);
  trimBar.position.set(0, interiorBaseY + interiorHeight + 0.01, 0);

  group.add(leftWall, rightWall, backWall, floorLiner, header, topCap, trimBar);

  if (secondaryAccentColor !== undefined) {
    const secMat = new THREE.MeshStandardMaterial({
      color: secondaryAccentColor,
      roughness: 0.28,
      metalness: 0.24,
    });
    const secBar = new THREE.Mesh(new THREE.BoxGeometry(width + 0.022, 0.022, 0.032), secMat);
    secBar.position.set(0, interiorBaseY + 0.008, depth / 2 + 0.006);
    group.add(secBar);
  }

  return {
    group,
    footHeight,
    interiorBaseY,
    interiorHeight,
    interiorWidth,
    interiorDepth,
    headerCenterY,
    topY,
  };
}
