import * as THREE from 'three';

function createSisalTexture() {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#c8a675';
  ctx.fillRect(0, 0, 256, 256);

  for (let y = 0; y < 256; y += 8) {
    ctx.fillStyle = y % 16 === 0 ? '#b8925e' : '#d5b586';
    ctx.fillRect(0, y, 256, 7);
    ctx.fillStyle = 'rgba(70,45,20,0.32)';
    ctx.fillRect(0, y + 6, 256, 2);

    ctx.strokeStyle = 'rgba(255,245,225,0.22)';
    ctx.lineWidth = 1;
    for (let x = -10; x < 266; x += 9) {
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x + 5, y + 6);
      ctx.stroke();
    }
  }

  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(2, 6);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createPlushTexture(baseHex, speckleHex) {
  const c = document.createElement('canvas');
  c.width = 128;
  c.height = 128;
  const ctx = c.getContext('2d');
  ctx.fillStyle = baseHex;
  ctx.fillRect(0, 0, 128, 128);

  for (let i = 0; i < 1600; i++) {
    ctx.fillStyle = speckleHex;
    ctx.globalAlpha = 0.08 + Math.random() * 0.12;
    ctx.fillRect(Math.random() * 128, Math.random() * 128, 2, 2);
  }

  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(3, 3);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

const sisalTex = createSisalTexture();
const plushCreamTex = createPlushTexture('#e6dfd5', '#b8a998');
const plushWarmTex = createPlushTexture('#8c5a3c', '#5c3620');
const plushSandTex = createPlushTexture('#d5c7b4', '#9e8c74');

function createAcrylicMaterial(isXray = false) {
  return new THREE.MeshPhysicalMaterial({
    color: isXray ? 0xbae6fd : 0xf0f9ff,
    transparent: true,
    opacity: isXray ? 0.24 : 0.34,
    roughness: 0.05,
    metalness: 0.05,
    clearcoat: 1.0,
    clearcoatRoughness: 0.04,
    reflectivity: 0.95,
    ior: 1.49,
    side: THREE.DoubleSide,
    depthWrite: false
  });
}

function createAcrylicRimMaterial(isXray = false) {
  return new THREE.MeshPhysicalMaterial({
    color: isXray ? 0x7dd3fc : 0xe2e8f0,
    transparent: true,
    opacity: isXray ? 0.55 : 0.62,
    roughness: 0.1,
    metalness: 0.1,
    clearcoat: 1.0,
    side: THREE.DoubleSide
  });
}

export function resolveMat(mats, defaultMat, originKey) {
  if (!mats.isOrigin || !originKey || !mats.origin) return defaultMat;
  return mats.origin[originKey] || defaultMat;
}

export function getMaterials(matMode) {
  if (matMode === 'origin') {
    const softNeutral = new THREE.MeshStandardMaterial({
      color: 0x64748b,
      roughness: 0.85,
      transparent: true,
      opacity: 0.55,
      side: THREE.DoubleSide
    });
    return {
      base: new THREE.MeshStandardMaterial({ color: 0x10b981, roughness: 0.62 }),
      plat: new THREE.MeshStandardMaterial({ color: 0x10b981, roughness: 0.62 }),
      cave: new THREE.MeshStandardMaterial({ color: 0xf97316, roughness: 0.65 }),
      bed: new THREE.MeshStandardMaterial({ color: 0x10b981, roughness: 0.62 }),
      foam: softNeutral,
      hammock: softNeutral,
      stairs: new THREE.MeshStandardMaterial({ color: 0xf97316, roughness: 0.65 }),
      rung: new THREE.MeshStandardMaterial({ color: 0xea580c, roughness: 0.65 }),
      post: new THREE.MeshStandardMaterial({ color: 0x38bdf8, roughness: 0.55 }),
      pine: new THREE.MeshStandardMaterial({ color: 0x94a3b8, roughness: 0.7 }),
      metal: new THREE.MeshStandardMaterial({ color: 0x475569, roughness: 0.4, metalness: 0.7 }),
      plug: new THREE.MeshStandardMaterial({ color: 0x64748b, roughness: 0.75 }),
      acrylic: createAcrylicMaterial(false),
      acrylicRim: createAcrylicRimMaterial(false),
      origin: {
        reused: new THREE.MeshStandardMaterial({ color: 0x10b981, roughness: 0.58 }),
        new_mdf: new THREE.MeshStandardMaterial({ color: 0xf97316, roughness: 0.62 }),
        tube_90: new THREE.MeshStandardMaterial({ color: 0x38bdf8, roughness: 0.52 }),
        tube_83: new THREE.MeshStandardMaterial({ color: 0xa78bfa, roughness: 0.52 }),
        tube_85: new THREE.MeshStandardMaterial({ color: 0xfacc15, roughness: 0.52 })
      },
      showEdges: true,
      showHardware: false,
      isXray: false,
      isOrigin: true
    };
  }

  if (matMode === 'tapizado') {
    return {
      base: new THREE.MeshStandardMaterial({ map: plushWarmTex, roughness: 0.92, metalness: 0.02 }),
      plat: new THREE.MeshStandardMaterial({ map: plushWarmTex, roughness: 0.9, metalness: 0.02 }),
      cave: new THREE.MeshStandardMaterial({ map: plushCreamTex, roughness: 0.94, metalness: 0.0 }),
      bed: new THREE.MeshStandardMaterial({ map: plushCreamTex, roughness: 0.92, metalness: 0.0 }),
      foam: new THREE.MeshStandardMaterial({ map: plushSandTex, roughness: 0.95 }),
      hammock: new THREE.MeshStandardMaterial({ map: plushCreamTex, roughness: 0.95, side: THREE.DoubleSide }),
      stairs: new THREE.MeshStandardMaterial({ map: plushSandTex, roughness: 0.9 }),
      rung: new THREE.MeshStandardMaterial({ map: plushWarmTex, roughness: 0.85 }),
      post: new THREE.MeshStandardMaterial({ map: sisalTex, roughness: 0.92 }),
      pine: new THREE.MeshStandardMaterial({ color: 0xdfb678, roughness: 0.7 }),
      metal: new THREE.MeshStandardMaterial({ color: 0x94a3b8, roughness: 0.35, metalness: 0.8 }),
      plug: new THREE.MeshStandardMaterial({ color: 0xb47b44, roughness: 0.8 }),
      acrylic: createAcrylicMaterial(false),
      acrylicRim: createAcrylicRimMaterial(false),
      showEdges: false,
      showHardware: false,
      isXray: false
    };
  }

  if (matMode === 'mdf') {
    const mdfMat = new THREE.MeshStandardMaterial({ color: 0xc9a273, roughness: 0.78 });
    const mdfDark = new THREE.MeshStandardMaterial({ color: 0xb58d5e, roughness: 0.8 });
    return {
      base: mdfDark,
      plat: mdfMat,
      cave: mdfMat,
      bed: mdfMat,
      foam: new THREE.MeshStandardMaterial({ color: 0xfef08a, roughness: 0.9, transparent: true, opacity: 0.85 }),
      hammock: new THREE.MeshStandardMaterial({
        color: 0xe2e8f0,
        roughness: 0.9,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.75
      }),
      stairs: mdfMat,
      rung: mdfDark,
      post: new THREE.MeshStandardMaterial({ color: 0x8f6b47, roughness: 0.88 }),
      pine: new THREE.MeshStandardMaterial({ color: 0xecd098, roughness: 0.65 }),
      metal: new THREE.MeshStandardMaterial({ color: 0x64748b, roughness: 0.3, metalness: 0.85 }),
      plug: new THREE.MeshStandardMaterial({ color: 0x9a6b3e, roughness: 0.75 }),
      acrylic: createAcrylicMaterial(false),
      acrylicRim: createAcrylicRimMaterial(false),
      showEdges: true,
      showHardware: true,
      isXray: false
    };
  }

  // X-Ray mode
  const ghost = (hex, op = 0.24) =>
    new THREE.MeshPhysicalMaterial({
      color: hex,
      transparent: true,
      opacity: op,
      roughness: 0.2,
      depthWrite: false
    });

  return {
    base: ghost(0x38bdf8, 0.22),
    plat: ghost(0x38bdf8, 0.22),
    cave: ghost(0x818cf8, 0.2),
    bed: ghost(0x34d399, 0.22),
    foam: ghost(0xfde047, 0.25),
    hammock: new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.22,
      side: THREE.DoubleSide,
      depthWrite: false
    }),
    stairs: ghost(0xf59e0b, 0.28),
    rung: ghost(0xf59e0b, 0.45),
    post: ghost(0x94a3b8, 0.22),
    pine: new THREE.MeshStandardMaterial({ color: 0xfacc15, roughness: 0.4 }),
    metal: new THREE.MeshStandardMaterial({ color: 0xf43f5e, roughness: 0.3, metalness: 0.5 }),
    plug: new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.5 }),
    acrylic: createAcrylicMaterial(true),
    acrylicRim: createAcrylicRimMaterial(true),
    showEdges: true,
    showHardware: true,
    isXray: true
  };
}
