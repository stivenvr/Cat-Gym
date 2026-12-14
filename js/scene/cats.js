import * as THREE from 'three';

const PALETTES = {
  tuxedo: { fur: 0x334155, accent: 0xe2e8f0, earIn: 0xfda4af },
  ginger: { fur: 0xd97706, accent: 0xfef3c7, earIn: 0xfca5a5 },
  siamese: { fur: 0xd6c7b2, accent: 0x4b382a, earIn: 0xfda4af }
};

/**
 * Standing / perched scale cat (~36 cm body length).
 */
function createStandingCat(palette) {
  const cat = new THREE.Group();
  const furMat = new THREE.MeshStandardMaterial({ color: palette.fur, roughness: 0.85 });
  const accentMat = new THREE.MeshStandardMaterial({ color: palette.accent, roughness: 0.9 });
  const earInMat = new THREE.MeshStandardMaterial({ color: palette.earIn, roughness: 0.9 });

  const body = new THREE.Mesh(new THREE.CapsuleGeometry(5.0, 12.5, 8, 16), furMat);
  body.rotation.z = Math.PI / 2;
  body.position.set(0, 7.2, 0);
  body.castShadow = true;
  cat.add(body);

  const chest = new THREE.Mesh(new THREE.SphereGeometry(4.2, 12, 12), accentMat);
  chest.position.set(5.2, 6.5, 0);
  cat.add(chest);

  const head = new THREE.Mesh(new THREE.SphereGeometry(4.6, 16, 16), furMat);
  head.position.set(10.0, 13.0, 0);
  head.castShadow = true;
  cat.add(head);

  [-2.2, 2.2].forEach((ez) => {
    const ear = new THREE.Mesh(new THREE.ConeGeometry(1.6, 3.6, 4), furMat);
    ear.position.set(10.0, 17.6, ez);
    ear.rotation.x = ez > 0 ? 0.25 : -0.25;
    cat.add(ear);

    const earIn = new THREE.Mesh(new THREE.ConeGeometry(0.95, 2.2, 4), earInMat);
    earIn.position.set(10.6, 17.4, ez);
    cat.add(earIn);
  });

  [
    [5.8, 2.1],
    [5.8, -2.1],
    [-5.8, 2.3],
    [-5.8, -2.3]
  ].forEach(([px, pz]) => {
    const leg = new THREE.Mesh(new THREE.CylinderGeometry(1.35, 1.25, 6.2, 10), furMat);
    leg.position.set(px, 3.1, pz);
    cat.add(leg);

    const paw = new THREE.Mesh(new THREE.SphereGeometry(1.45, 10, 10), accentMat);
    paw.position.set(px + 0.7, 1.1, pz);
    cat.add(paw);
  });

  const tailCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-8.5, 8.2, 0),
    new THREE.Vector3(-13.2, 11.8, 2),
    new THREE.Vector3(-14.2, 17.5, 4),
    new THREE.Vector3(-11.4, 20.5, 5)
  ]);
  cat.add(new THREE.Mesh(new THREE.TubeGeometry(tailCurve, 16, 1.05, 8, false), furMat));

  return cat;
}

/**
 * Curled-up sleeping scale cat (~24 cm diameter), ideal for the acrylic dome,
 * hammock, or top beds.
 */
function createCurledCat(palette) {
  const cat = new THREE.Group();
  const furMat = new THREE.MeshStandardMaterial({ color: palette.fur, roughness: 0.88 });
  const accentMat = new THREE.MeshStandardMaterial({ color: palette.accent, roughness: 0.92 });
  const earInMat = new THREE.MeshStandardMaterial({ color: palette.earIn, roughness: 0.9 });

  // Curled donut-shaped body
  const body = new THREE.Mesh(new THREE.TorusGeometry(6.2, 4.3, 14, 28, Math.PI * 1.68), furMat);
  body.rotation.x = Math.PI / 2;
  body.position.set(0, 4.4, 0);
  body.castShadow = true;
  cat.add(body);

  // Soft center belly cushion
  const center = new THREE.Mesh(new THREE.SphereGeometry(5.6, 16, 12), accentMat);
  center.scale.set(1.1, 0.55, 1.0);
  center.position.set(0, 3.2, 0);
  cat.add(center);

  // Tucked paws underneath (cute when viewed through the clear acrylic dome!)
  [
    [3.5, 1.4, 3.0],
    [-2.5, 1.4, 4.2],
    [-4.2, 1.4, -2.0],
    [2.8, 1.4, -3.5]
  ].forEach(([px, py, pz]) => {
    const paw = new THREE.Mesh(new THREE.SphereGeometry(1.75, 10, 10), accentMat);
    paw.scale.set(1.1, 0.65, 1.1);
    paw.position.set(px, py, pz);
    cat.add(paw);
  });

  // Resting head on front edge
  const head = new THREE.Mesh(new THREE.SphereGeometry(4.4, 16, 16), furMat);
  head.position.set(6.5, 6.2, 2.5);
  head.castShadow = true;
  cat.add(head);

  // Ears
  [
    [5.6, 10.2, 0.6],
    [7.4, 10.2, 4.1]
  ].forEach(([ex, ey, ez]) => {
    const ear = new THREE.Mesh(new THREE.ConeGeometry(1.5, 3.2, 4), furMat);
    ear.position.set(ex, ey, ez);
    cat.add(ear);
    const earIn = new THREE.Mesh(new THREE.ConeGeometry(0.85, 2.0, 4), earInMat);
    earIn.position.set(ex + 0.3, ey - 0.1, ez + 0.2);
    cat.add(earIn);
  });

  // Curled tail tip wrapping near head
  const tailCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-4.5, 4.2, 5.5),
    new THREE.Vector3(0.5, 4.0, 8.8),
    new THREE.Vector3(5.8, 4.2, 7.6)
  ]);
  cat.add(new THREE.Mesh(new THREE.TubeGeometry(tailCurve, 12, 1.15, 8, false), accentMat));

  return cat;
}

/**
 * Populates 0..3 scale cats in natural resting spots for V1 or V2 (Assembled mode only).
 */
export function buildCats(catGroup, state, M) {
  catGroup.clear();
  if (state.viewMode !== 'assembled' || state.catCount <= 0) return;

  const { cfg, D } = M;
  const ox = cfg.id === 'v3' ? cfg.originX : -cfg.width / 2;
  const oz = cfg.id === 'v3' ? cfg.originZ : -D / 2;
  const isV2 = cfg.id === 'v2';
  const isV3 = cfg.id === 'v3';

  const placements = isV3
    ? [
        {
          // Cat 1: Ginger curled inside the transparent acrylic dome (T3)
          create: () => createCurledCat(PALETTES.ginger),
          pos: [ox + cfg.domeCenterX, M.yN3Top - cfg.domeDepth + 1.4, oz + cfg.domeCenterZ],
          rotY: 0.45
        },
        {
          // Cat 2: Tuxedo perched on the top XL throne (T5)
          create: () => createStandingCat(PALETTES.tuxedo),
          pos: [ox + cfg.t5.x + 2, M.yN4Top + 2.3, oz + cfg.t5.z],
          rotY: -0.3
        },
        {
          // Cat 3: Siamese curled on the N3 left bunk (T7), side-by-side with the dome
          create: () => createCurledCat(PALETTES.siamese),
          pos: [ox + cfg.t7.x + 6.5, M.yN3Top + 1.9, oz + cfg.t7.z],
          rotY: -0.55
        }
      ]
    : isV2
    ? [
        {
          // Cat 1: Ginger curled inside the transparent acrylic dome!
          create: () => createCurledCat(PALETTES.ginger),
          pos: [ox + cfg.domePlatX, M.yRightTop - cfg.domeDepth + 1.4, oz + cfg.domePlatZ],
          rotY: 0.4
        },
        {
          // Cat 2: Tuxedo perched on the top left mirador bed
          create: () => createStandingCat(PALETTES.tuxedo),
          pos: [ox + cfg.caveX, M.yBedLTop + 1.8, oz + cfg.caveZ],
          rotY: -0.35
        },
        {
          // Cat 3: Siamese curled in the XL hammock
          create: () => createCurledCat(PALETTES.siamese),
          pos: [ox + cfg.platLeftW + M.hammockSpan / 2, M.yN1Top - 8.2, oz + cfg.centralDepth / 2],
          rotY: -0.6
        }
      ]
    : [
        {
          // Cat 1: Tuxedo on top left bed ("U")
          create: () => createStandingCat(PALETTES.tuxedo),
          pos: [ox + cfg.caveX, M.yBedLTop + 1.8, oz + cfg.caveZ],
          rotY: -0.35
        },
        {
          // Cat 2: Ginger curled on right bed ("L")
          create: () => createCurledCat(PALETTES.ginger),
          pos: [ox + cfg.bedRightX, M.yRightTop + 1.8, oz + cfg.bedRightZ],
          rotY: 0.5
        },
        {
          // Cat 3: Siamese curled in the hammock
          create: () => createCurledCat(PALETTES.siamese),
          pos: [ox + cfg.platLeftW + M.hammockSpan / 2, M.yN1Top - 8.2, oz + cfg.centralDepth / 2],
          rotY: -0.5
        }
      ];

  const count = Math.min(state.catCount, placements.length);
  for (let i = 0; i < count; i++) {
    const p = placements[i];
    const cat = p.create();
    cat.position.set(...p.pos);
    cat.rotation.y = p.rotY;
    catGroup.add(cat);
  }
}
