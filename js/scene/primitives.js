import * as THREE from 'three';

/**
 * Adds a mesh to a parent group with optional edge lines and pickable registration.
 */
export function addMesh(parent, geo, mat, x, y, z, meta, pickableList) {
  const mesh = new THREE.Mesh(geo, mat);
  mesh.position.set(x, y, z);
  mesh.castShadow = !mat.transparent;
  mesh.receiveShadow = true;
  mesh.userData = meta || {};
  parent.add(mesh);

  if (pickableList && meta && meta.pickable !== false) {
    pickableList.push(mesh);
  }

  if (meta && meta.edges) {
    const edges = new THREE.EdgesGeometry(geo, 22);
    const line = new THREE.LineSegments(
      edges,
      new THREE.LineBasicMaterial({
        color: meta.xray ? 0x7dd3fc : 0x451a03,
        transparent: true,
        opacity: meta.xray ? 0.48 : 0.42
      })
    );
    mesh.add(line);
  }

  return mesh;
}

/**
 * Extruded cave front wall with centered arched doorway cutout.
 */
export function createArchWallGeometry(w, h, depth, archW, archH) {
  const r = archW / 2;
  const straightH = Math.max(2, archH - r);
  const shape = new THREE.Shape();

  shape.moveTo(-w / 2, 0);
  shape.lineTo(-r, 0);
  shape.lineTo(-r, straightH);
  shape.absarc(0, straightH, r, Math.PI, 0, true);
  shape.lineTo(r, 0);
  shape.lineTo(w / 2, 0);
  shape.lineTo(w / 2, h);
  shape.lineTo(-w / 2, h);
  shape.closePath();

  const geo = new THREE.ExtrudeGeometry(shape, { depth, bevelEnabled: false, curveSegments: 28 });
  geo.translate(0, -h / 2, -depth / 2);
  return geo;
}

/**
 * Extruded cave side wall with circular porthole window cutout (used in V2).
 */
export function createPortholeWallGeometry(w, h, depth, holeRadius = 7, holeYOffset = 1) {
  const shape = new THREE.Shape();
  shape.moveTo(-w / 2, -h / 2);
  shape.lineTo(w / 2, -h / 2);
  shape.lineTo(w / 2, h / 2);
  shape.lineTo(-w / 2, h / 2);
  shape.closePath();

  const hole = new THREE.Path();
  hole.absarc(0, holeYOffset, holeRadius, 0, Math.PI * 2, false);
  shape.holes.push(hole);

  const geo = new THREE.ExtrudeGeometry(shape, { depth, bevelEnabled: false, curveSegments: 32 });
  geo.translate(0, 0, -depth / 2);
  return geo;
}

/**
 * Horizontal MDF board with optional rounded corners and one or more circular
 * cutouts (pass-through tube holes and/or acrylic dome cutout).
 * Each hole is { x, z, r } in board-local coordinates.
 */
export function createBoardWithHoles(w, d, thickness, holes = [], cornerR = 0) {
  const hw = w / 2;
  const hd = d / 2;
  const r = Math.min(cornerR, hw * 0.4, hd * 0.4);

  const shape = new THREE.Shape();
  if (r > 0.05) {
    shape.moveTo(-hw + r, -hd);
    shape.lineTo(hw - r, -hd);
    shape.quadraticCurveTo(hw, -hd, hw, -hd + r);
    shape.lineTo(hw, hd - r);
    shape.quadraticCurveTo(hw, hd, hw - r, hd);
    shape.lineTo(-hw + r, hd);
    shape.quadraticCurveTo(-hw, hd, -hw, hd - r);
    shape.lineTo(-hw, -hd + r);
    shape.quadraticCurveTo(-hw, -hd, -hw + r, -hd);
  } else {
    shape.moveTo(-hw, -hd);
    shape.lineTo(hw, -hd);
    shape.lineTo(hw, hd);
    shape.lineTo(-hw, hd);
  }
  shape.closePath();

  holes.forEach((h) => {
    const hole = new THREE.Path();
    // rotateX(+Math.PI/2) maps shape +Y to world +Z
    hole.absarc(h.x, h.z, h.r, 0, Math.PI * 2, true);
    shape.holes.push(hole);
  });

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: thickness,
    bevelEnabled: false,
    curveSegments: 36
  });
  geo.rotateX(Math.PI / 2);
  geo.translate(0, thickness / 2, 0);
  return geo;
}

/**
 * Horizontal MDF board with rounded front corners and a centered/offset circular cutout
 * for mounting the transparent acrylic dome bowl.
 */
export function createBoardWithCircularCutout(
  w,
  d,
  thickness,
  holeRadius,
  cornerR = 5,
  holeOffsetX = 0,
  holeOffsetZ = 0
) {
  return createBoardWithHoles(w, d, thickness, [{ x: holeOffsetX, z: holeOffsetZ, r: holeRadius }], cornerR);
}

/**
 * Adds the rock-solid "Method 1" floating-board assembly underneath a pass-through
 * board (visible in MDF Crudo & Rayos X):
 *  - Internal solid wood plug (Ø int × 7 cm) fixed inside the cardboard tube
 *  - 3 metallic 2" L-brackets screwed to the underside of the board AND through
 *    the cardboard directly into the internal wood plug (zero wobble).
 */
export function addStopPin(parent, x, yUnderBoard, z, tubeDiam, mats, fam = 'F7', intDiam = null) {
  if (!mats.showHardware) return;
  const rOut = tubeDiam / 2;
  const rIn = (intDiam || tubeDiam - 1.6) / 2;

  // 1. Internal solid wood plug (7 cm tall) centered right below the board
  const plugH = 7.0;
  addMesh(
    parent,
    new THREE.CylinderGeometry(rIn, rIn, plugH, 18),
    mats.plug,
    x,
    yUnderBoard - plugH / 2 + 1.0,
    z,
    {
      fam,
      name: 'Taco Interno de Madera (Anclaje Flotante)',
      dim: `Ø ${(rIn * 2).toFixed(1)} × ${plugH}.0 cm`,
      note: 'Se baja con colbón hasta la marca de la tabla y se fija con 4 tornillos por fuera. Recibe los tornillos de las escuadras en L.',
      pickable: false
    }
  );

  // 2. Three 2" metallic L-brackets at 120° around the tube under the board
  const legLen = 4.2;
  const thick = 0.45;
  const width = 1.8;
  for (let i = 0; i < 3; i++) {
    const angle = (i * Math.PI * 2) / 3 + Math.PI / 6;
    const brG = new THREE.Group();
    brG.position.set(x, yUnderBoard, z);
    brG.rotation.y = angle;

    // Vertical leg pressed against tube outer wall (screws into internal wood plug)
    addMesh(
      brG,
      new THREE.BoxGeometry(thick, legLen, width),
      mats.metal,
      rOut + thick / 2,
      -legLen / 2,
      0,
      { fam, pickable: false }
    );
    // Horizontal leg pressed flat against underside of floating board
    addMesh(
      brG,
      new THREE.BoxGeometry(legLen, thick, width),
      mats.metal,
      rOut + legLen / 2,
      -thick / 2,
      0,
      { fam, pickable: false }
    );
    parent.add(brG);
  }
}

/**
 * Builds the transparent acrylic hemispherical cat bed (like a round clear bowl
 * with an upper flat mounting flange and 6 small stainless screws).
 * Local origin Y = 0 sits flush on top of the supporting MDF platform.
 */
export function createAcrylicDomeGroup(innerDiam, flangeDiam, depth, mats, meta, pickableList) {
  const g = new THREE.Group();
  const rIn = innerDiam / 2;
  const rOut = flangeDiam / 2;

  // 1. Hemispherical clear bowl hanging downward from Y = 0 to Y = -depth
  const bowlGeo = new THREE.SphereGeometry(rIn, 48, 28, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2);
  bowlGeo.scale(1, depth / rIn, 1);
  const bowl = new THREE.Mesh(bowlGeo, mats.acrylic);
  bowl.position.y = 0;
  bowl.renderOrder = 10;
  bowl.userData = meta;
  g.add(bowl);
  if (pickableList) pickableList.push(bowl);

  // 2. Flat acrylic mounting flange (pestaña) resting on top of the MDF cutout
  const flangeShape = new THREE.Shape();
  flangeShape.absarc(0, 0, rOut, 0, Math.PI * 2, false);
  const flangeHole = new THREE.Path();
  flangeHole.absarc(0, 0, rIn - 0.15, 0, Math.PI * 2, true);
  flangeShape.holes.push(flangeHole);

  const flangeGeo = new THREE.ExtrudeGeometry(flangeShape, {
    depth: 0.45,
    bevelEnabled: true,
    bevelThickness: 0.08,
    bevelSize: 0.08,
    bevelSegments: 2,
    curveSegments: 48
  });
  flangeGeo.rotateX(-Math.PI / 2);
  const flange = new THREE.Mesh(flangeGeo, mats.acrylicRim);
  flange.position.y = 0.05;
  flange.renderOrder = 11;
  flange.userData = meta;
  g.add(flange);
  if (pickableList) pickableList.push(flange);

  // 3. Subtle specular edge highlight rings so the clear silhouette reads crisply
  const rimLineMat = new THREE.LineBasicMaterial({
    color: mats.isXray ? 0x7dd3fc : 0xe0f2fe,
    transparent: true,
    opacity: 0.65
  });
  [rIn, rOut].forEach((rad, i) => {
    const pts = [];
    const segs = 64;
    for (let k = 0; k <= segs; k++) {
      const a = (k / segs) * Math.PI * 2;
      pts.push(new THREE.Vector3(Math.cos(a) * rad, i === 0 ? 0.52 : 0.3, Math.sin(a) * rad));
    }
    g.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), rimLineMat));
  });

  // 4. 6 small stainless steel mounting screws around the flange
  const rScrew = (rIn + rOut) / 2;
  const screwGeo = new THREE.CylinderGeometry(0.32, 0.32, 0.25, 10);
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2 + Math.PI / 6;
    const screw = new THREE.Mesh(screwGeo, mats.metal);
    screw.position.set(Math.cos(a) * rScrew, 0.55, Math.sin(a) * rScrew);
    g.add(screw);
  }

  return g;
}

/**
 * Parabolic hammock cloth mesh spanning across X.
 */
export function createHammockGeometry(spanW, depthD, sag) {
  const geo = new THREE.PlaneGeometry(spanW, depthD, 24, 10);
  geo.rotateX(-Math.PI / 2);
  const pos = geo.attributes.position;

  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const z = pos.getZ(i);
    const nx = x / (spanW / 2);
    const nz = z / (depthD / 2);
    const y = -sag * (1 - nx * nx) * (0.85 + 0.15 * (1 - nz * nz));
    pos.setY(i, y);
  }

  geo.computeVertexNormals();
  return geo;
}

/**
 * Floating pill sprite for 3D dimension labels and badges.
 */
export function createLabelSprite(
  text,
  bgColor = '#0f172a',
  textColor = '#38bdf8',
  borderColor = '#38bdf8',
  scale = 1.0
) {
  const c = document.createElement('canvas');
  const ctx = c.getContext('2d');
  const fontSize = 36;
  ctx.font = `700 ${fontSize}px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif`;
  const tw = ctx.measureText(text).width;
  const padX = 22;
  const padY = 14;
  c.width = Math.ceil(tw + padX * 2);
  c.height = fontSize + padY * 2;

  ctx.fillStyle = bgColor;
  ctx.strokeStyle = borderColor;
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.roundRect(3, 3, c.width - 6, c.height - 6, 14);
  ctx.fill();
  ctx.stroke();

  ctx.font = `700 ${fontSize}px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif`;
  ctx.fillStyle = textColor;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, c.width / 2, c.height / 2 + 1);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  const mat = new THREE.SpriteMaterial({ map: tex, transparent: true, depthTest: false });
  const sp = new THREE.Sprite(mat);
  const ratio = c.width / c.height;
  sp.scale.set(6.8 * ratio * scale, 6.8 * scale, 1);
  sp.renderOrder = 99;
  return sp;
}

const ORIGIN_TAG_STYLES = {
  reused: { bg: 'rgba(6, 78, 59, 0.94)', text: '#6ee7b7', border: '#10b981' },
  new_mdf: { bg: 'rgba(124, 45, 18, 0.94)', text: '#fdba74', border: '#f97316' },
  tube_90: { bg: 'rgba(12, 74, 110, 0.94)', text: '#7dd3fc', border: '#38bdf8' },
  tube_83: { bg: 'rgba(76, 29, 149, 0.94)', text: '#ddd6fe', border: '#a78bfa' },
  tube_85: { bg: 'rgba(113, 63, 18, 0.94)', text: '#fef08a', border: '#facc15' }
};

/**
 * Adds a color-matched 3D identification tag (e.g. "T1", "NUEVO", "Ø9.0")
 * when Origin visualization mode is active.
 */
export function addOriginTag(parent, x, y, z, text, originKey, scale = 0.72) {
  const st = ORIGIN_TAG_STYLES[originKey] || ORIGIN_TAG_STYLES.reused;
  const sp = createLabelSprite(text, st.bg, st.text, st.border, scale);
  sp.position.set(x, y, z);
  parent.add(sp);
  return sp;
}

/**
 * Draws a 3D dimension line with ticks and a floating measurement label.
 */
export function addDimensionLine(parent, p1, p2, label, color = 0x38bdf8) {
  const v1 = new THREE.Vector3(...p1);
  const v2 = new THREE.Vector3(...p2);
  const mat = new THREE.LineBasicMaterial({ color, transparent: true, opacity: 0.9 });

  parent.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints([v1, v2]), mat));

  const dir = new THREE.Vector3().subVectors(v2, v1).normalize();
  const perp = Math.abs(dir.y) > 0.9 ? new THREE.Vector3(1, 0, 0) : new THREE.Vector3(0, 1, 0);
  const tick = 2.2;

  [v1, v2].forEach((p) => {
    const t1 = p.clone().addScaledVector(perp, tick);
    const t2 = p.clone().addScaledVector(perp, -tick);
    parent.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints([t1, t2]), mat));
  });

  const mid = v1.clone().add(v2).multiplyScalar(0.5);
  const hex = '#' + color.toString(16).padStart(6, '0');
  const sp = createLabelSprite(label, 'rgba(15,23,42,0.92)', '#f8fafc', hex, 0.82);
  sp.position.copy(mid);
  parent.add(sp);
}
