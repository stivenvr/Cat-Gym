import * as THREE from 'three';
import {
  addMesh,
  createArchWallGeometry,
  createPortholeWallGeometry,
  createBoardWithHoles,
  createBoardWithCircularCutout,
  createAcrylicDomeGroup,
  createHammockGeometry,
  createLabelSprite,
  addStopPin,
  addOriginTag,
  addDimensionLine
} from './primitives.js';
import { resolveMat } from './materials.js';
import { buildV3FamilyGroup, addV3AssembledDimensions } from './builderV3.js';

const FAMILIES = ['F1', 'F2', 'F3', 'F4', 'F5', 'F6', 'F7'];

/**
 * Builds a single family group (F1..F7) for V1 or V2 reusing the user's
 * 7 boards (including joined T1+T2 base and T4+T5 central platform) and 6 real tubes.
 */
function buildFamilyGroup(famId, state, mats, M, pickable, assembledCoords) {
  const g = new THREE.Group();
  const { cfg, D } = M;
  const mdf = cfg.mdf;
  const edges = mats.showEdges;
  const xray = !!mats.isXray;
  const isV2 = cfg.id === 'v2';

  const ox = -cfg.width / 2;
  const oz = -D / 2;

  if (famId === 'F1') {
    const y0 = cfg.legH;
    const dLeft = D;
    const dRight = Math.min(D, cfg.baseRightD);

    // Left half: User's T1 (45.0 × 65.0 cm)
    addMesh(
      g,
      new THREE.BoxGeometry(cfg.baseLeftW - 0.12, mdf, dLeft),
      resolveMat(mats, mats.base, 'reused'),
      ox + cfg.baseLeftW / 2,
      y0 + mdf * 0.5,
      oz + dLeft / 2,
      {
        fam: 'F1',
        name: 'Base Izquierda [TU TABLA T1]',
        dim: `45.0 × ${dLeft.toFixed(1)} × 1.5 cm (0 cortes)`,
        note: 'Tu tabla T1 (65×45) rotada y unida lado a lado con T2 usando 3 listones de pino por debajo.',
        edges,
        xray
      },
      pickable
    );

    // Right half: User's T2 (41.4 × 64.5 cm)
    addMesh(
      g,
      new THREE.BoxGeometry(cfg.baseRightW - 0.12, mdf, dRight),
      resolveMat(mats, mats.base, 'reused'),
      ox + cfg.baseLeftW + cfg.baseRightW / 2,
      y0 + mdf * 0.5,
      oz + dRight / 2,
      {
        fam: 'F1',
        name: 'Base Derecha [TU TABLA T2]',
        dim: `41.4 × ${dRight.toFixed(1)} × 1.5 cm (0 cortes)`,
        note: 'Tu tabla T2 (64.5×41.4) alineada atrás con T1; juntas forman una base de 86.4 × 65 cm sin comprar madera.',
        edges,
        xray
      },
      pickable
    );

    if (mats.isOrigin) {
      addOriginTag(g, ox + cfg.baseLeftW / 2, y0 + mdf + 3.2, oz + dLeft - 10, 'T1', 'reused');
      addOriginTag(g, ox + cfg.baseLeftW + cfg.baseRightW / 2, y0 + mdf + 3.2, oz + dRight - 10, 'T2', 'reused');
    }

    // 3 Pine joining cleats underneath the T1+T2 seam (always visible in MDF/X-Ray, subtle in Tapizado)
    const seamX = ox + cfg.baseLeftW;
    [10, D / 2, D - 10].forEach((cz, idx) => {
      addMesh(
        g,
        new THREE.BoxGeometry(26, 2.0, 5.0),
        mats.pine,
        seamX,
        y0 - 1.0,
        oz + cz,
        {
          fam: 'F1',
          name: `Listón de Unión Base #${idx + 1} (Pino)`,
          dim: '26.0 × 5.0 × 2.0 cm',
          note: 'Atornillado por debajo cruzando la unión entre T1 y T2 (encolar + 6 tornillos por listón).',
          edges: mats.showEdges,
          xray
        },
        pickable
      );
    });

    // 4 Elevating legs (10 cm)
    const legOffX = cfg.width / 2 - 6;
    const legOffZ = D / 2 - 6;
    [
      [-legOffX, -legOffZ],
      [legOffX, -legOffZ],
      [-legOffX, legOffZ],
      [legOffX, legOffZ]
    ].forEach(([lx, lz], idx) => {
      addMesh(
        g,
        new THREE.CylinderGeometry(1.8, 1.4, y0, 14),
        mats.metal,
        lx,
        y0 / 2,
        lz,
        {
          fam: 'F1',
          name: `Pata Elevadora #${idx + 1}`,
          dim: 'Alto 10.0 cm',
          note: 'Permite barrer y trapear debajo sin mover el gimnasio.',
          edges: false
        },
        pickable
      );
    });

    // 2 Wall-anchor L-brackets at rear edge
    const bOff = cfg.width * 0.3;
    [-bOff, bOff].forEach((bx, idx) => {
      addMesh(
        g,
        new THREE.BoxGeometry(2.5, 5.0, 1.2),
        mats.metal,
        bx,
        y0 + mdf + 2.5,
        -D / 2 + 0.6,
        {
          fam: 'F1',
          name: `Anclaje a Pared #${idx + 1}`,
          dim: 'Escuadra L + chazo 1/4"',
          note: 'Ancla la base T1+T2 a la pared trasera para total rigidez con 2–3 gatos.',
          pickable: true
        },
        pickable
      );
    });

    if (mats.showHardware) {
      cfg.axesX.forEach((ax) =>
        cfg.axesZ.forEach((az) => {
          addMesh(
            g,
            new THREE.CylinderGeometry(1.1, 1.1, mdf + 0.6, 12),
            mats.metal,
            ox + ax,
            y0 + mdf / 2,
            oz + az,
            { fam: 'F1', pickable: false },
            pickable
          );
        })
      );
    }
  }

  if (famId === 'F2') {
    const yBase = assembledCoords ? M.yN1Bot : 12;
    const xL = ox + cfg.platLeftW / 2;
    const zL = oz + cfg.platLeftD / 2;
    const xR = ox + cfg.width - cfg.platRightW / 2;
    const zR = 0;

    const rHoleLeft = cfg.diamLeft / 2 + 0.15;
    const rHoleRight = cfg.diamRight / 2 + 0.15;
    const leftHoles = cfg.axesZ.map((az) => ({
      x: cfg.axesX[0] - cfg.platLeftW / 2,
      z: az - cfg.platLeftD / 2,
      r: rHoleLeft
    }));
    const rightHoles = cfg.axesZ.map((az) => ({
      x: cfg.axesX[1] - (cfg.width - cfg.platRightW / 2),
      z: az - D / 2,
      r: rHoleRight
    }));

    addMesh(
      g,
      createBoardWithHoles(cfg.platLeftW, cfg.platLeftD, mdf, leftHoles),
      resolveMat(mats, mats.plat, 'reused'),
      xL,
      yBase + mdf / 2,
      zL,
      {
        fam: 'F2',
        name: isV2 ? 'Plat. Izq. N1 Flotante [DE TU T6]' : 'Plat. Izq. N1 Flotante [DE TU T3]',
        dim: `${cfg.platLeftW}.0 × ${cfg.platLeftD}.0 × 1.5 cm (2 huecos Ø9.2)`,
        note: 'Atraviesan los 2 tubos izquierdos continuos (sin espárragos) y apoya sobre 2 pasadores horizontales ocultos 1/4".',
        edges,
        xray
      },
      pickable
    );

    addMesh(
      g,
      createBoardWithHoles(cfg.platRightW, D, mdf, rightHoles),
      resolveMat(mats, mats.plat, 'new_mdf'),
      xR,
      yBase + mdf / 2,
      zR,
      {
        fam: 'F2',
        name: 'Balcón Der. N1 Flotante [MDF NUEVO]',
        dim: `${cfg.platRightW}.0 × ${D}.0 × 1.5 cm (2 huecos Ø8.5)`,
        note: `Pieza de retal MDF nuevo atravesada por los 2 tubos derechos (el trasero de 99.5 cm sigue entero hasta arriba!).`,
        edges,
        xray
      },
      pickable
    );

    if (assembledCoords) {
      cfg.axesZ.forEach((az) => {
        addStopPin(g, ox + cfg.axesX[0], yBase, oz + az, cfg.diamLeft, mats, 'F2');
        addStopPin(g, ox + cfg.axesX[1], yBase, oz + az, cfg.diamRight, mats, 'F2');
      });
    }

    if (mats.isOrigin) {
      addOriginTag(g, xL, yBase + mdf + 3.2, zL + 10, isV2 ? 'de T6' : 'de T3', 'reused');
      addOriginTag(g, xR, yBase + mdf + 3.2, oz + D - 8, 'NUEVO', 'new_mdf');
    }

    const hamGeo = createHammockGeometry(M.hammockSpan, 36, 9.5);
    addMesh(
      g,
      hamGeo,
      mats.hammock,
      ox + cfg.platLeftW + M.hammockSpan / 2,
      yBase + mdf * 0.7,
      oz + cfg.centralDepth / 2,
      {
        fam: 'F2',
        name: 'Hamaca XL de Tela Reforzada',
        dim: `Vano ${M.hammockSpan.toFixed(1)} × 40.0 cm`,
        note: 'Tela peluche doble (50 × 38 cm con dobladillo) grapada y reforzada bajo los bordes internos de N1.',
        edges: false,
        xray
      },
      pickable
    );
  }

  if (famId === 'F3') {
    const len = M.stairLen;
    const ang = Math.atan2(M.stairRise, M.stairRun);
    const stairGroup = new THREE.Group();

    const stairOrigin = isV2 ? 'new_mdf' : 'reused';
    addMesh(
      stairGroup,
      new THREE.BoxGeometry(16, mdf, len),
      resolveMat(mats, mats.stairs, stairOrigin),
      0,
      0,
      0,
      {
        fam: 'F3',
        name: isV2 ? 'Tabla Escalera [MDF NUEVO]' : 'Tabla Escalera [DE TU TABLA T3]',
        dim: `${len.toFixed(1)} × 16.0 × 1.5 cm`,
        note: isV2
          ? `Inclinación ${M.stairAngleDeg.toFixed(1)}°. Sale del retal de MDF nuevo.`
          : `Inclinación ${M.stairAngleDeg.toFixed(1)}°. Cabe entera en el sobrante de tu tabla T3 (50×45 cm).`,
        edges,
        xray
      },
      pickable
    );

    for (let i = 1; i <= 4; i++) {
      const zOff = -len / 2 + (len * i) / 5;
      addMesh(
        stairGroup,
        new THREE.BoxGeometry(15.6, mdf, 3.0),
        resolveMat(mats, mats.rung, stairOrigin),
        0,
        mdf,
        zOff,
        {
          fam: 'F3',
          name: `Peldaño Escalera #${i} ${isV2 ? '[MDF NUEVO]' : '[DE TU T3]'}`,
          dim: '16.0 × 3.0 × 1.5 cm',
          note: 'Atornillar desde la cara inferior de la rampa.',
          edges,
          xray
        },
        pickable
      );
    }

    if (mats.isOrigin) {
      addOriginTag(stairGroup, 0, 5.5, 0, isV2 ? 'NUEVO' : 'de T3', stairOrigin, 0.66);
    }

    if (mats.showHardware) {
      [-5.5, 5.5].forEach((bx) => {
        addMesh(stairGroup, new THREE.BoxGeometry(1.8, 3.5, 3.5), mats.metal, bx, -2.0, -len / 2 + 2.2, {
          fam: 'F3',
          pickable: false
        });
        addMesh(stairGroup, new THREE.BoxGeometry(1.8, 3.0, 3.0), mats.metal, bx, -1.5, len / 2 - 2.2, {
          fam: 'F3',
          pickable: false
        });
      });
    }

    stairGroup.rotation.x = ang;
    if (assembledCoords) {
      const zMid = oz + cfg.centralDepth + M.stairRun / 2;
      const yMid = M.yN1Top + M.stairRise / 2;
      stairGroup.position.set(ox + cfg.axesX[1], yMid, zMid);
    } else {
      stairGroup.position.set(0, M.stairRise / 2 + 1, 0);
    }
    g.add(stairGroup);
  }

  if (famId === 'F4') {
    const yPos = assembledCoords ? M.yN2Bot + mdf / 2 : mdf / 2;
    const zPos = assembledCoords ? oz + cfg.centralDepth / 2 : 0;
    const halfW = cfg.centralW / 4; // 22.5 cm each board center from X=0

    // Left half: User's T4 (45.0 × 40.0 cm)
    addMesh(
      g,
      new THREE.BoxGeometry(45.0 - 0.12, mdf, cfg.centralDepth),
      resolveMat(mats, mats.plat, 'reused'),
      -halfW,
      yPos,
      zPos,
      {
        fam: 'F4',
        name: 'Plataforma Central Izq. [TU TABLA T4]',
        dim: '45.0 × 40.0 × 1.5 cm (0 cortes)',
        note: 'Tu primera tabla de 45×40 cm intacta, unida a T5 con 2 listones de pino por debajo. Sostiene 100% de la cueva.',
        edges,
        xray
      },
      pickable
    );

    // Right half: User's T5 (45.0 × 40.0 cm) with 1 pass-through hole for the WHOLE 99.5 cm rear-right tube
    const t5Hole = [
      {
        x: ox + cfg.axesX[1] - halfW,
        z: cfg.axesZ[0] - cfg.centralDepth / 2,
        r: cfg.diamRight / 2 + 0.15
      }
    ];
    addMesh(
      g,
      createBoardWithHoles(45.0 - 0.12, cfg.centralDepth, mdf, t5Hole),
      resolveMat(mats, mats.plat, 'reused'),
      halfW,
      yPos,
      zPos,
      {
        fam: 'F4',
        name: 'Plataforma Central Der. [TU TABLA T5] (1 hueco)',
        dim: '45.0 × 40.0 × 1.5 cm · 1 hueco Ø8.5',
        note: 'La atraviesa el tubo entero de 99.5 cm (con pasador tope oculto debajo) para seguir subiendo hasta la parte superior derecha.',
        edges,
        xray
      },
      pickable
    );

    if (assembledCoords) {
      addStopPin(g, ox + cfg.axesX[1], M.yN2Bot, oz + cfg.axesZ[0], cfg.diamRight, mats, 'F4');
    }

    if (mats.isOrigin) {
      addOriginTag(g, -halfW - 14, yPos + 3.2, zPos + 16, 'T4', 'reused');
      addOriginTag(g, halfW, yPos + 3.2, zPos + 14, 'T5', 'reused');
    }

    // 2 Pine joining cleats underneath center seam (X = 0)
    [-10, 10].forEach((dz, idx) => {
      addMesh(
        g,
        new THREE.BoxGeometry(24, 2.0, 5.0),
        mats.pine,
        0,
        yPos - mdf / 2 - 1.0,
        zPos + dz,
        {
          fam: 'F4',
          name: `Listón de Unión N2 #${idx + 1} (Pino)`,
          dim: '24.0 × 5.0 × 2.0 cm',
          note: 'Une T4 y T5 por debajo formando una plataforma rígida de 90 × 40 cm sin cortes.',
          edges: mats.showEdges,
          xray
        },
        pickable
      );
    });
  }

  if (famId === 'F5') {
    const cw = cfg.caveW;
    const cd = cfg.caveD;
    const ch = cfg.caveH;
    const caveG = new THREE.Group();

    addMesh(
      caveG,
      new THREE.BoxGeometry(mdf, ch, cd),
      mats.cave,
      -cw / 2 + mdf / 2,
      ch / 2,
      0,
      {
        fam: 'F5',
        name: 'Pared Lateral Izq. Cueva [MDF NUEVO]',
        dim: `${cd}.0 × ${ch}.0 × 1.5 cm`,
        note: 'Sale del retal de MDF nuevo.',
        edges,
        xray
      },
      pickable
    );

    if (isV2) {
      const portholeGeo = createPortholeWallGeometry(cd, ch, mdf, 7, 1);
      const rightWall = addMesh(
        caveG,
        portholeGeo,
        mats.cave,
        cw / 2 - mdf / 2,
        ch / 2,
        0,
        {
          fam: 'F5',
          name: 'Pared Lateral Der. (Ventana Ø 14) [MDF NUEVO]',
          dim: `${cd}.0 × ${ch}.0 × 1.5 cm`,
          note: 'Ojo de buey circular de Ø 14 cm hacia el domo acrílico.',
          edges,
          xray
        },
        pickable
      );
      rightWall.rotation.y = Math.PI / 2;
    } else {
      addMesh(
        caveG,
        new THREE.BoxGeometry(mdf, ch, cd),
        mats.cave,
        cw / 2 - mdf / 2,
        ch / 2,
        0,
        {
          fam: 'F5',
          name: 'Pared Lateral Der. Cueva [MDF NUEVO]',
          dim: `${cd}.0 × ${ch}.0 × 1.5 cm`,
          note: 'Sale del retal de MDF nuevo.',
          edges,
          xray
        },
        pickable
      );
    }

    addMesh(
      caveG,
      new THREE.BoxGeometry(cw - 2 * mdf, ch, mdf),
      mats.cave,
      0,
      ch / 2,
      -cd / 2 + mdf / 2,
      {
        fam: 'F5',
        name: 'Pared Trasera Cueva [MDF NUEVO]',
        dim: `${(cw - 2 * mdf).toFixed(1)} × ${ch}.0 × 1.5 cm`,
        note: 'Encaja entre las dos paredes laterales.',
        edges,
        xray
      },
      pickable
    );

    const archGeo = createArchWallGeometry(cw - 2 * mdf, ch, mdf, 18, 20);
    addMesh(
      caveG,
      archGeo,
      mats.cave,
      0,
      ch / 2,
      cd / 2 - mdf / 2,
      {
        fam: 'F5',
        name: 'Pared Frontal Cueva (Arco) [MDF NUEVO]',
        dim: `${(cw - 2 * mdf).toFixed(1)} × ${ch}.0 cm (arco 18×20)`,
        note: 'Calar arco centrado de 18 × 20 cm.',
        edges,
        xray
      },
      pickable
    );

    addMesh(
      caveG,
      new THREE.BoxGeometry(cw, mdf, cd),
      mats.cave,
      0,
      ch + mdf / 2,
      0,
      {
        fam: 'F5',
        name: 'Techo de Cueva [MDF NUEVO]',
        dim: `${cw}.0 × ${cd}.0 × 1.5 cm`,
        note: 'Soporta el poste superior izquierdo en su centro exacto.',
        edges,
        xray
      },
      pickable
    );

    if (mats.showHardware) {
      const px = cw / 2 - mdf - 1;
      const pz = cd / 2 - mdf - 1;
      [
        [-px, -pz],
        [px, -pz],
        [-px, pz],
        [px, pz]
      ].forEach(([x, z], idx) => {
        addMesh(
          caveG,
          new THREE.BoxGeometry(2, ch - 0.2, 2),
          mats.pine,
          x,
          ch / 2,
          z,
          {
            fam: 'F5',
            name: `Refuerzo Pino Interno #${idx + 1}`,
            dim: `2.0 × 2.0 × ${ch}.0 cm`,
            note: 'Encolar y atornillar en las 4 esquinas internas.',
            edges: false
          },
          pickable
        );
      });
    }

    if (mats.isOrigin) {
      addOriginTag(caveG, 0, ch + 4.5, cd / 2, 'Cueva NUEVA', 'new_mdf', 0.68);
    }

    if (assembledCoords) {
      caveG.position.set(ox + cfg.caveX, M.yN2Top, oz + cfg.caveZ);
    }
    g.add(caveG);
  }

  if (famId === 'F6') {
    const bh = cfg.bedBorderH;

    // --- Top Left Bed ("U" border, uses User's T7 intact: 41.2 × 36.7 cm) ---
    const bedL = new THREE.Group();
    const bW = cfg.bedLeftW;
    const bD = cfg.bedLeftD;

    addMesh(
      bedL,
      new THREE.BoxGeometry(bW, mdf, bD),
      resolveMat(mats, mats.bed, 'reused'),
      0,
      mdf / 2,
      0,
      {
        fam: 'F6',
        name: 'Base Cama Mirador ("U") [TU TABLA T7]',
        dim: `${bW} × ${bD} × 1.5 cm (0 cortes)`,
        note: 'Usa tu tabla T7 (41.2×36.7 cm) entera sin cortar. Fijar al poste superior con 3 tornillos en triángulo.',
        edges,
        xray
      },
      pickable
    );

    addMesh(
      bedL,
      new THREE.BoxGeometry(bW - 3.2, 2.0, bD - 1.8),
      mats.foam,
      0,
      mdf + 1.0,
      0.7,
      {
        fam: 'F6',
        name: 'Espuma Acolchada Cama Mirador',
        dim: `${(bW - 3.2).toFixed(1)} × ${(bD - 1.8).toFixed(1)} × 2.0 cm`,
        note: 'Espuma de 2 cm bajo el tapizado.',
        edges: false
      },
      pickable
    );

    addMesh(
      bedL,
      new THREE.BoxGeometry(mdf, bh, bD),
      resolveMat(mats, mats.bed, 'new_mdf'),
      -bW / 2 + mdf / 2,
      mdf + bh / 2,
      0,
      {
        fam: 'F6',
        name: 'Borde Lateral Izq. [MDF NUEVO]',
        dim: `${bD} × ${bh}.0 × 1.5 cm`,
        note: 'Atornillar desde abajo de T7.',
        edges,
        xray
      },
      pickable
    );

    addMesh(
      bedL,
      new THREE.BoxGeometry(mdf, bh, bD),
      resolveMat(mats, mats.bed, 'new_mdf'),
      bW / 2 - mdf / 2,
      mdf + bh / 2,
      0,
      {
        fam: 'F6',
        name: 'Borde Lateral Der. [MDF NUEVO]',
        dim: `${bD} × ${bh}.0 × 1.5 cm`,
        note: 'Atornillar desde abajo de T7.',
        edges,
        xray
      },
      pickable
    );

    addMesh(
      bedL,
      new THREE.BoxGeometry(bW - 2 * mdf, bh, mdf),
      resolveMat(mats, mats.bed, isV2 ? 'reused' : 'new_mdf'),
      0,
      mdf + bh / 2,
      -bD / 2 + mdf / 2,
      {
        fam: 'F6',
        name: isV2 ? 'Borde Trasero [RETAZO DE TU T6]' : 'Borde Trasero [MDF NUEVO]',
        dim: `${(bW - 2 * mdf).toFixed(1)} × ${bh}.0 × 1.5 cm`,
        note: isV2 ? 'Sale de la tira sobrante (13×45) de tu tabla T6.' : 'Encaja entre los dos laterales.',
        edges,
        xray
      },
      pickable
    );

    if (mats.isOrigin) {
      addOriginTag(bedL, 0, mdf + bh + 4, bD / 2, 'T7', 'reused');
    }

    if (mats.showHardware) {
      for (let k = 0; k < 3; k++) {
        const a = (k * Math.PI * 2) / 3;
        addMesh(bedL, new THREE.CylinderGeometry(0.45, 0.45, 2.4, 8), mats.metal, Math.cos(a) * 2.2, 0.5, Math.sin(a) * 2.2, {
          fam: 'F6',
          pickable: false
        });
      }
    }

    if (isV2) {
      // --- V2: Acrylic Dome in User's T3 intact (50.0 × 45.0 cm) ---
      const domeMod = new THREE.Group();
      const holeR = cfg.domeInnerDiam / 2;
      const holeOffX = cfg.domeCenterX - cfg.domePlatX; // +1.3 cm
      const holeOffZ = cfg.domeCenterZ - cfg.domePlatZ; // 0.0 cm

      const boardGeo = createBoardWithCircularCutout(
        cfg.domePlatW,
        cfg.domePlatD,
        mdf,
        holeR,
        5.5,
        holeOffX,
        holeOffZ
      );
      addMesh(
        domeMod,
        boardGeo,
        resolveMat(mats, mats.plat, 'reused'),
        0,
        mdf / 2,
        0,
        {
          fam: 'F6',
          name: 'Tablero Soporte Domo [TU TABLA T3]',
          dim: '50.0 × 45.0 × 1.5 cm (calado Ø 32 cm)',
          note: 'Usa tu tabla T3 (50×45 cm) sin cortes rectos; solo el calado circular Ø 32 cm. Apoya sobre 3 postes gruesos Ø 9.0 en T5.',
          edges,
          xray
        },
        pickable
      );

      if (mats.isOrigin) {
        addOriginTag(domeMod, -17, mdf + 4.5, 16, 'T3', 'reused');
      }

      const domeMeta = {
        fam: 'F6',
        name: 'Cama Domo de Acrílico Transparente',
        dim: `Ø ${cfg.domeInnerDiam} cm int · Ø ${cfg.domeFlangeDiam} cm pestaña · Prof. ${cfg.domeDepth} cm`,
        note: 'Semiesfera acrílica transparente con pestaña atornillada con 6 tornillos metálicos sobre tu tabla T3.'
      };
      const acrylicDome = createAcrylicDomeGroup(
        cfg.domeInnerDiam,
        cfg.domeFlangeDiam,
        cfg.domeDepth,
        mats,
        domeMeta,
        pickable
      );
      acrylicDome.position.set(holeOffX, mdf, holeOffZ);
      domeMod.add(acrylicDome);

      if (assembledCoords) {
        bedL.position.set(ox + cfg.caveX, M.yBedLBot, oz + cfg.caveZ);
        domeMod.position.set(ox + cfg.domePlatX, M.yRightBot, oz + cfg.domePlatZ);
      } else {
        bedL.position.set(-29, 0, 0);
        domeMod.position.set(24, cfg.domeDepth + 1, 0);
      }
      g.add(bedL, domeMod);
    } else {
      // --- V1: Right Bed ("L" border, uses User's T6 trimmed once to 35×35 cm) ---
      const bedR = new THREE.Group();
      const rW = cfg.bedRightW;
      const rD = cfg.bedRightD;

      addMesh(
        bedR,
        new THREE.BoxGeometry(rW, mdf, rD),
        resolveMat(mats, mats.bed, 'reused'),
        0,
        mdf / 2,
        0,
        {
          fam: 'F6',
          name: 'Base Cama Derecha ("L") [DE TU TABLA T6]',
          dim: `${rW}.0 × ${rD}.0 × 1.5 cm (1 corte a T6 45×35)`,
          note: 'Despuntas 10 cm a tu tabla T6 (45×35) para dejarla de 35×35 cm; ese sobrante (10×35) sirve para el borde trasero.',
          edges,
          xray
        },
        pickable
      );

      addMesh(
        bedR,
        new THREE.BoxGeometry(rW - 1.8, 2.0, rD - 1.8),
        mats.foam,
        -0.7,
        mdf + 1.0,
        0.7,
        {
          fam: 'F6',
          name: 'Espuma Acolchada Cama Derecha',
          dim: `${(rW - 1.8).toFixed(1)} × ${(rD - 1.8).toFixed(1)} × 2.0 cm`,
          note: 'Espuma de 2 cm bajo el tapizado.',
          edges: false
        },
        pickable
      );

      addMesh(
        bedR,
        new THREE.BoxGeometry(mdf, bh, rD),
        resolveMat(mats, mats.bed, 'new_mdf'),
        rW / 2 - mdf / 2,
        mdf + bh / 2,
        0,
        {
          fam: 'F6',
          name: 'Borde Lateral Der. (Cama "L") [MDF NUEVO]',
          dim: `${rD}.0 × ${bh}.0 × 1.5 cm`,
          note: 'Atornillado desde abajo de la base.',
          edges,
          xray
        },
        pickable
      );

      addMesh(
        bedR,
        new THREE.BoxGeometry(rW - mdf, bh, mdf),
        resolveMat(mats, mats.bed, 'reused'),
        -mdf / 2,
        mdf + bh / 2,
        -rD / 2 + mdf / 2,
        {
          fam: 'F6',
          name: 'Borde Trasero (Cama "L") [RETAZO DE TU T6]',
          dim: `${(rW - mdf).toFixed(1)} × ${bh}.0 × 1.5 cm`,
          note: 'Sale del retazo de 10×35 cm al cortar tu tabla T6.',
          edges,
          xray
        },
        pickable
      );

      if (mats.isOrigin) {
        addOriginTag(bedR, 0, mdf + bh + 4, rD / 2, 'de T6', 'reused');
      }

      if (mats.showHardware) {
        for (let k = 0; k < 3; k++) {
          const a = (k * Math.PI * 2) / 3;
          addMesh(bedR, new THREE.CylinderGeometry(0.45, 0.45, 2.4, 8), mats.metal, Math.cos(a) * 2.2, 0.5, Math.sin(a) * 2.2, {
            fam: 'F6',
            pickable: false
          });
        }
      }

      if (assembledCoords) {
        bedL.position.set(ox + cfg.caveX, M.yBedLBot, oz + cfg.caveZ);
        bedR.position.set(ox + cfg.bedRightX, M.yRightBot, oz + cfg.bedRightZ);
      } else {
        bedL.position.set(-24, 0, 0);
        bedR.position.set(24, 0, 0);
      }
      g.add(bedL, bedR);
    }
  }

  if (famId === 'F7') {
    const tubeOriginKey = (diam) => (diam >= 8.9 ? 'tube_90' : diam <= 8.35 ? 'tube_83' : 'tube_85');

    const makePost = (h, diam, intDiam, x, yBot, z, label, note, hasDoubleStudBottom = false, showTag = false) => {
      const rPost = diam / 2;
      const oKey = tubeOriginKey(diam);
      const pG = new THREE.Group();
      const dim = `Ø ${diam.toFixed(1)} ext / ${intDiam.toFixed(1)} int × ${h.toFixed(1)} cm`;
      addMesh(
        pG,
        new THREE.CylinderGeometry(rPost, rPost, h, 24),
        resolveMat(mats, mats.post, oKey),
        0,
        h / 2,
        0,
        {
          fam: 'F7',
          name: label,
          dim,
          note,
          edges,
          xray
        },
        pickable
      );

      if (mats.isOrigin && showTag) {
        addOriginTag(pG, 0, h / 2, rPost + 2.2, `Ø${diam.toFixed(1)}`, oKey, 0.62);
      }

      if (mats.showHardware) {
        const rPlug = intDiam / 2;
        addMesh(pG, new THREE.CylinderGeometry(rPlug, rPlug, 3.6, 18), mats.plug, 0, 1.9, 0, {
          fam: 'F7',
          pickable: false
        });
        addMesh(pG, new THREE.CylinderGeometry(rPlug, rPlug, 3.6, 18), mats.plug, 0, h - 1.9, 0, {
          fam: 'F7',
          pickable: false
        });
        if (hasDoubleStudBottom) {
          addMesh(pG, new THREE.CylinderGeometry(0.55, 0.55, 11, 10), mats.metal, 0, -0.75, 0, {
            fam: 'F7',
            pickable: false
          });
        }
      }

      pG.position.set(x, yBot, z);
      g.add(pG);
    };

    if (assembledCoords) {
      // 1-2. Left continuous pass-through tubes (Base -> N1 -> N2, Ø 9.0 from Tubo 150.5 cm)
      cfg.axesZ.forEach((az, iz) => {
        makePost(
          M.baseToN2H,
          cfg.diamLeft,
          7.2,
          ox + cfg.axesX[0],
          M.yBaseTop,
          oz + az,
          `Tubo Pasante Izq. #${iz + 1} [Tubo 150.5 cm]`,
          'Sube en una sola pieza desde la base atravesando Plat. Izq. N1 hasta sostener T4.',
          false,
          iz === 1
        );
      });

      // 3. Rear-Right WHOLE UNCUT 99.5 cm tube (Base -> N1 -> N2 -> Top Right Bed/Dome!)
      makePost(
        cfg.rightWholeTubeH,
        cfg.diamRight,
        7.0,
        ox + cfg.axesX[1],
        M.yBaseTop,
        oz + cfg.axesZ[0],
        isV2
          ? 'Tubo 99.5 cm ENTERO (Base → Domo T3)'
          : 'Tubo 99.5 cm ENTERO (Base → Cama T6)',
        '0 cortes. Atraviesa Balcón N1 y Plataforma T5 con pasadores tope ocultos y remata sosteniendo la parte superior derecha.',
        false,
        true
      );

      // 4. Front-Right pass-through tube (Base -> N1 -> N2, Ø 8.3 from Tubo 99.5 #2)
      makePost(
        M.baseToN2H,
        cfg.diamRight,
        7.0,
        ox + cfg.axesX[1],
        M.yBaseTop,
        oz + cfg.axesZ[1],
        'Tubo Pasante Der-Frente [Tubo 99.5 #2]',
        '1 solo corte. Atraviesa Balcón N1 y termina bajo T5 para despejar la llegada de la escalera.',
        false,
        true
      );

      // 5. Top post over Cave -> T7 bed
      makePost(
        cfg.topPostH,
        cfg.diamTop,
        isV2 ? 7.0 : 7.5,
        ox + cfg.caveX,
        M.yCaveTop,
        oz + cfg.caveZ,
        isV2 ? 'Poste Alto Izq. [Tubo 99.5 #3]' : 'Poste Alto Izq. [Tubo 148.0 cm]',
        isV2
          ? 'Sale del sobrante del Tubo 99.5 #3 junto con los 2 postes izquierdos del domo.'
          : 'Sale de tu tubo Ø 8.5 cm (sobran 108 cm). Sostiene la cama T7 sobre la cueva.',
        false,
        true
      );

      if (isV2) {
        // 6-7. Two left dome posts (from Tubo 99.5 #3)
        cfg.domeLeftPosts.forEach((dp, idx) => {
          makePost(
            M.domeLeftPostH,
            cfg.diamRight,
            7.0,
            ox + dp.x,
            M.yN2Top,
            oz + dp.z,
            `${dp.label} [Tubo 99.5 #3]`,
            'Junto con el tubo entero de 99.5 cm a la derecha forma el triángulo rígido que sostiene el domo T3.',
            false,
            idx === 1
          );
        });
      }
    } else {
      const sp = 14;
      // Left 2 pass-through tubes (Ø 9.0)
      makePost(M.baseToN2H, cfg.diamLeft, 7.2, -sp * 1.6, 0, 14, 'Pasante Izq. #1 (Ø 9.0)', 'De tubo 150.5 cm.', false, true);
      makePost(M.baseToN2H, cfg.diamLeft, 7.2, -sp * 0.7, 0, 14, 'Pasante Izq. #2 (Ø 9.0)', 'De tubo 150.5 cm.', false, false);
      // Rear-Right WHOLE 99.5 cm + Front-Right pass-through (Ø 8.3)
      makePost(cfg.rightWholeTubeH, cfg.diamRight, 7.0, sp * 0.4, 0, 14, 'Tubo 99.5 ENTERO (Ø 8.3)', '0 cortes (Base → Arriba).', false, true);
      makePost(M.baseToN2H, cfg.diamRight, 7.0, sp * 1.4, 0, 14, 'Pasante Der-Frente (Ø 8.3)', '1 corte del tubo 99.5 #2.', false, false);

      if (isV2) {
        makePost(M.domeLeftPostH, cfg.diamRight, 7.0, -sp * 0.8, 0, -14, 'Domo Izq. #1 (Ø 8.3)', 'Del tubo 99.5 #3.', false, false);
        makePost(M.domeLeftPostH, cfg.diamRight, 7.0, 0, 0, -14, 'Domo Izq. #2 (Ø 8.3)', 'Del tubo 99.5 #3.', false, false);
        makePost(cfg.topPostH, cfg.diamTop, 7.0, sp * 0.9, 0, -14, 'Poste Alto Cueva (Ø 8.3)', 'Sobrante del tubo 99.5 #3.', false, false);
      } else {
        makePost(cfg.topPostH, cfg.diamTop, 7.5, 0, 0, -14, 'Poste Alto Cueva (Ø 8.5)', '1 corte del tubo 148.0 cm.', false, true);
      }
    }
  }

  return g;
}

/**
 * Rebuilds the entire gym scene (either 'assembled' or 'catalog') and returns
 * pickable meshes + catalog camera anchors.
 */
export function buildGymScene(rootGroup, dimsGroup, state, mats, M) {
  rootGroup.clear();
  dimsGroup.clear();

  const pickable = [];
  const catalogAnchors = {};
  const { cfg, D } = M;
  const isV2 = cfg.id === 'v2';
  const isV3 = cfg.id === 'v3';

  if (state.viewMode === 'catalog') {
    const footprints = isV3
      ? {
          F1: { w: 74, d: 56 },
          F2: { w: 54, d: 46 },
          F3: { w: 74, d: 52 },
          F4: { w: 60, d: 56 },
          F5: { w: 54, d: 50 },
          F6: { w: 98, d: 50 },
          F7: { w: 72, d: 56 }
        }
      : {
          F1: { w: cfg.width + 10, d: D + 14 },
          F2: { w: cfg.width + 10, d: D + 14 },
          F3: { w: 38, d: 54 },
          F4: { w: cfg.centralW + 8, d: 50 },
          F5: { w: 46, d: 46 },
          F6: { w: isV2 ? 108 : 96, d: 54 },
          F7: { w: isV2 ? 72 : 62, d: 56 }
        };
    const gap = 22;
    const totalSpan = FAMILIES.reduce((acc, f) => acc + footprints[f].w, 0) + gap * (FAMILIES.length - 1);
    let curX = -totalSpan / 2;

    FAMILIES.forEach((fid) => {
      const fp = footprints[fid];
      const cx = curX + fp.w / 2;
      curX += fp.w + gap;

      const fg = isV3
        ? buildV3FamilyGroup(fid, mats, M, pickable, false)
        : buildFamilyGroup(fid, state, mats, M, pickable, false);
      fg.position.set(cx, 0, 0);
      rootGroup.add(fg);

      const isSelected = state.selectedFam === fid;
      const selPadColor = isV3 ? 0x059669 : isV2 ? 0x7c3aed : 0x0284c7;
      const selBorderColor = isV3 ? 0x34d399 : isV2 ? 0xa78bfa : 0x38bdf8;
      const pad = new THREE.Mesh(
        new THREE.PlaneGeometry(fp.w, fp.d),
        new THREE.MeshBasicMaterial({
          color: isSelected ? selPadColor : 0x1e293b,
          transparent: true,
          opacity: isSelected ? 0.34 : 0.45
        })
      );
      pad.rotation.x = -Math.PI / 2;
      pad.position.set(cx, 0.05, 0);
      rootGroup.add(pad);

      const padBorder = new THREE.LineSegments(
        new THREE.EdgesGeometry(new THREE.BoxGeometry(fp.w, 0.2, fp.d)),
        new THREE.LineBasicMaterial({ color: isSelected ? selBorderColor : 0x475569 })
      );
      padBorder.position.set(cx, 0.1, 0);
      rootGroup.add(padBorder);

      const accentHex = isV3 ? '#34d399' : isV2 ? '#a78bfa' : '#38bdf8';
      const badge = createLabelSprite(fid, '#0f172a', accentHex, accentHex, 1.05);
      badge.position.set(cx, fid === 'F7' ? 66 : fid === 'F5' ? 42 : fid === 'F3' ? 45 : 30, -fp.d / 2 - 4);
      dimsGroup.add(badge);

      catalogAnchors[fid] = {
        target: new THREE.Vector3(cx, 16, 0),
        dist: Math.max(fp.w, fp.d) * 1.45 + 30
      };

      if (state.showDims) {
        const zFront = fp.d / 2 + 5;
        if (isV3) {
          if (fid === 'F1') {
            addDimensionLine(dimsGroup, [cx - 32.5, 1, zFront], [cx + 32.5, 1, zFront], 'T1: 65 × 45 cm', 0x34d399);
          } else if (fid === 'F2') {
            addDimensionLine(dimsGroup, [cx - 22.5, 1, zFront], [cx + 22.5, 1, zFront], 'T6: 45 × 35 cm');
          } else if (fid === 'F3') {
            addDimensionLine(dimsGroup, [cx - 32.25, 1, zFront], [cx + 32.25, 1, zFront], 'T2: 64.5 × 41.4 cm', 0x34d399);
          } else if (fid === 'F4') {
            addDimensionLine(dimsGroup, [cx - 25, 1, zFront], [cx + 25, 1, zFront], 'T3: 50 × 45 cm', 0xf59e0b);
          } else if (fid === 'F5') {
            addDimensionLine(dimsGroup, [cx - 22.5, 1, zFront], [cx + 22.5, 1, zFront], 'T4: 45 × 40 cm');
          } else if (fid === 'F6') {
            addDimensionLine(dimsGroup, [cx - 48.5, 1, zFront], [cx - 3.5, 1, zFront], 'T5: 45 × 40 cm');
            addDimensionLine(dimsGroup, [cx + 4.4, 1, zFront], [cx + 45.6, 1, zFront], 'T7: 41.2 × 36.7 cm', 0xf59e0b);
          } else if (fid === 'F7') {
            addDimensionLine(dimsGroup, [cx - 24, 1, zFront], [cx + 24, 1, zFront], '4 tubos enteros (0 cortes)', 0x34d399);
          }
        } else {
          const hw = cfg.width / 2;
          if (fid === 'F1') {
            addDimensionLine(dimsGroup, [cx - hw, 1, zFront], [cx + hw, 1, zFront], 'T1 (45) + T2 (41.4) = 86.4 cm');
            addDimensionLine(dimsGroup, [cx + hw + 5, 1, -D / 2], [cx + hw + 5, 1, D / 2], `${D} cm`, 0xf59e0b);
          } else if (fid === 'F2') {
            const hs = M.hammockSpan / 2;
            addDimensionLine(dimsGroup, [cx - hs, 15, zFront], [cx + hs, 15, zFront], `Hamaca ${M.hammockSpan.toFixed(1)} cm`, 0x10b981);
            addDimensionLine(dimsGroup, [cx + hw + 5, 13, -D / 2], [cx + hw + 5, 13, D / 2], `Balcón ${D} cm`, 0xf59e0b);
          } else if (fid === 'F3') {
            addDimensionLine(dimsGroup, [cx + 13, 1, -M.stairRun / 2], [cx + 13, M.stairRise + 1, -M.stairRun / 2], `Sube ${M.stairRise.toFixed(1)} cm`, 0x10b981);
            addDimensionLine(dimsGroup, [cx - 13, 1, -M.stairRun / 2], [cx - 13, 1, M.stairRun / 2], `${M.stairAngleDeg.toFixed(0)}° · L=${M.stairLen.toFixed(1)} cm`, 0xf59e0b);
          } else if (fid === 'F4') {
            addDimensionLine(dimsGroup, [cx - 45, 1, 25], [cx + 45, 1, 25], 'T4 (45) + T5 (45) = 90 cm');
            addDimensionLine(dimsGroup, [cx + 50, 1, -20], [cx + 50, 1, 20], '40 cm', 0xf59e0b);
          } else if (fid === 'F5') {
            addDimensionLine(dimsGroup, [cx - cfg.caveW / 2, 1, 22], [cx + cfg.caveW / 2, 1, 22], `${cfg.caveW} cm`);
            addDimensionLine(dimsGroup, [cx + cfg.caveW / 2 + 5, 0, 16], [cx + cfg.caveW / 2 + 5, 31.5, 16], '31.5 cm', 0x10b981);
            addDimensionLine(dimsGroup, [cx - 9, 10, 21], [cx + 9, 10, 21], isV2 ? 'Arco + Ventana Ø14' : 'Arco 18×20', 0xf59e0b);
          } else if (fid === 'F6') {
            if (isV2) {
              addDimensionLine(dimsGroup, [cx - 50, 1, 25], [cx - 8, 1, 25], 'T7: 41.2×36.7');
              addDimensionLine(dimsGroup, [cx - 1, 18, 25], [cx + 49, 18, 25], 'T3 (50×45) + Domo Ø32', 0xa78bfa);
            } else {
              addDimensionLine(dimsGroup, [cx - 45, 1, 22], [cx - 3, 1, 22], 'T7: 41.2×36.7 ("U")');
              addDimensionLine(dimsGroup, [cx + 6, 1, 22], [cx + 42, 1, 22], 'T6: 35×35 ("L")', 0xf59e0b);
            }
          } else if (fid === 'F7') {
            addDimensionLine(dimsGroup, [cx + 28, 0, 14], [cx + 28, cfg.rightWholeTubeH, 14], 'ENTERO: 99.5 cm', 0x34d399);
            addDimensionLine(dimsGroup, [cx - 28, 0, 14], [cx - 28, M.baseToN2H, 14], `Pasantes: ${M.baseToN2H.toFixed(1)} cm`);
          }
        }
      }
    });
  } else {
    // ASSEMBLED VIEW
    FAMILIES.forEach((fid) => {
      const fg = isV3
        ? buildV3FamilyGroup(fid, mats, M, pickable, true)
        : buildFamilyGroup(fid, state, mats, M, pickable, true);
      rootGroup.add(fg);
    });

    if (mats.isXray) {
      const ox = isV3 ? cfg.originX : -cfg.width / 2;
      const oz = isV3 ? cfg.originZ : -D / 2;
      cfg.axesX.forEach((ax) =>
        cfg.axesZ.forEach((az) => {
          const pts = [new THREE.Vector3(ox + ax, 0, oz + az), new THREE.Vector3(ox + ax, M.yN2Top + 4, oz + az)];
          const line = new THREE.Line(
            new THREE.BufferGeometry().setFromPoints(pts),
            new THREE.LineDashedMaterial({ color: 0xf43f5e, dashSize: 3, gapSize: 2 })
          );
          line.computeLineDistances();
          dimsGroup.add(line);
        })
      );
    }

    if (state.showDims) {
      if (isV3) {
        addV3AssembledDimensions(dimsGroup, M);
      } else {
        const hw = cfg.width / 2;
        const zF = D / 2 + 8;
        const xR = hw + 13;
        addDimensionLine(dimsGroup, [-hw, 1, zF], [hw, 1, zF], 'Base T1+T2: 86.4 cm');
        addDimensionLine(dimsGroup, [xR, 1, -D / 2], [xR, 1, D / 2], `Fondo ${D} cm`, 0xf59e0b);
        addDimensionLine(dimsGroup, [xR, 0, -D / 2 - 6], [xR, M.totalH, -D / 2 - 6], `H = ${M.totalH.toFixed(0)} cm`, 0x10b981);
        addDimensionLine(dimsGroup, [-hw - 10, 0, -D / 2], [-hw - 10, M.yN1Top, -D / 2], `N1 ${M.yN1Top.toFixed(0)} cm`);
        addDimensionLine(dimsGroup, [-hw - 10, M.yN1Top, -D / 2], [-hw - 10, M.yN2Top, -D / 2], `N2 ${M.yN2Top.toFixed(0)} cm`, 0xf59e0b);
        if (isV2) {
          addDimensionLine(
            dimsGroup,
            [xR, M.yN2Top, -D / 2 + cfg.domePlatZ],
            [xR, M.yRightTop, -D / 2 + cfg.domePlatZ],
            `Domo T3: ${M.yRightTop.toFixed(0)} cm`,
            0xa78bfa
          );
        }
      }
    }
  }

  return { pickable, catalogAnchors };
}
