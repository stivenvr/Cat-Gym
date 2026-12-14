import * as THREE from 'three';
import {
  addMesh,
  createArchWallGeometry,
  createPortholeWallGeometry,
  createBoardWithHoles,
  createHammockGeometry,
  createLabelSprite,
  addStopPin,
  addOriginTag,
  addDimensionLine
} from './primitives.js';
import { resolveMat } from './materials.js';

const FAMILIES = ['F1', 'F2', 'F3', 'F4', 'F5', 'F6', 'F7'];

/**
 * Builds a single family group (F1..F7) for any of the 3 stair proposals (p1, p2, p3).
 */
function buildFamilyGroup(famId, state, mats, M, pickable, assembledCoords) {
  const g = new THREE.Group();
  const { cfg, D } = M;
  const mdf = cfg.mdf;
  const edges = mats.showEdges;
  const xray = !!mats.isXray;

  const ox = -cfg.width / 2;
  const oz = -D / 2;

  if (famId === 'F1') {
    const y0 = cfg.legH;
    const dLeft = D;
    const dRight = Math.min(D, cfg.baseRightD);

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
        note: 'Tu tabla T2 (64.5×41.4) alineada atrás con T1; juntas forman una base de 86.4 × 65 cm.',
        edges,
        xray
      },
      pickable
    );

    if (mats.isOrigin) {
      addOriginTag(g, ox + cfg.baseLeftW / 2, y0 + mdf + 3.2, oz + dLeft - 10, 'T1', 'reused');
      addOriginTag(g, ox + cfg.baseLeftW + cfg.baseRightW / 2, y0 + mdf + 3.2, oz + dRight - 10, 'T2', 'reused');
    }

    // 3 Pine joining cleats underneath T1+T2 seam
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
          note: 'Atornillado por debajo cruzando la unión entre T1 y T2.',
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
          note: 'Ancla la base T1+T2 a la pared trasera.',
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
    const dLeft = cfg.leftBalcony ? D : cfg.centralDepth;
    const dRight = cfg.rightBalcony ? D : cfg.centralDepth;

    const xL = ox + cfg.platLeftW / 2;
    const zL = oz + dLeft / 2;
    const xR = ox + cfg.width - cfg.platRightW / 2;
    const zR = oz + dRight / 2;

    const rHoleLeft = cfg.diamLeft / 2 + 0.15;
    const rHoleRight = cfg.diamRight / 2 + 0.15;
    const leftHoles = cfg.axesZ.map((az) => ({
      x: cfg.axesX[0] - cfg.platLeftW / 2,
      z: az - dLeft / 2,
      r: rHoleLeft
    }));
    const rightHoles = cfg.axesZ.map((az) => ({
      x: cfg.axesX[1] - (cfg.width - cfg.platRightW / 2),
      z: az - dRight / 2,
      r: rHoleRight
    }));

    const leftOrigin = cfg.leftBalcony ? 'new_mdf' : 'reused';
    const rightOrigin = cfg.leftBalcony ? 'reused' : 'new_mdf';

    addMesh(
      g,
      createBoardWithHoles(cfg.platLeftW, dLeft, mdf, leftHoles),
      resolveMat(mats, mats.plat, leftOrigin),
      xL,
      yBase + mdf / 2,
      zL,
      {
        fam: 'F2',
        name: cfg.leftBalcony
          ? 'Balcón Izquierdo N1 [MDF NUEVO]'
          : 'Plat. Izquierda N1 [DE TU TABLA T3]',
        dim: `${cfg.platLeftW}.0 × ${dLeft}.0 × 1.5 cm (2 huecos Ø9.2)`,
        note: cfg.leftBalcony
          ? 'Balcón izquierdo para arrancar la escalera hacia la puerta de la cueva. Fijado con tacos internos de 7 cm + 3 escuadras L debajo.'
          : 'Sale de tu tabla T3 (50×45). Fijada a los 2 tubos izquierdos con tacos internos de 7 cm + 3 escuadras L debajo.',
        edges,
        xray
      },
      pickable
    );

    addMesh(
      g,
      createBoardWithHoles(cfg.platRightW, dRight, mdf, rightHoles),
      resolveMat(mats, mats.plat, rightOrigin),
      xR,
      yBase + mdf / 2,
      zR,
      {
        fam: 'F2',
        name: cfg.leftBalcony
          ? 'Plat. Derecha N1 [DE TU TABLA T3]'
          : 'Plat. Derecha N1 Compacta [MDF NUEVO]',
        dim: `${cfg.platRightW}.0 × ${dRight}.0 × 1.5 cm (2 huecos Ø8.5)`,
        note: cfg.leftBalcony
          ? 'Sale de tu tabla T3 (50×45) junto con la escalera y los 4 peldaños. Deja despejado todo el frente derecho.'
          : 'Al pasar la escalera al lado izquierdo, esta plataforma baja a solo 22×40 cm (ahorra MDF nuevo).',
        edges,
        xray
      },
      pickable
    );

    if (assembledCoords) {
      cfg.axesZ.forEach((az) => {
        addStopPin(g, ox + cfg.axesX[0], yBase, oz + az, cfg.diamLeft, mats, 'F2', 7.2);
        addStopPin(g, ox + cfg.axesX[1], yBase, oz + az, cfg.diamRight, mats, 'F2', 7.0);
      });
    }

    if (mats.isOrigin) {
      addOriginTag(g, xL, yBase + mdf + 3.2, oz + dLeft - 7, cfg.leftBalcony ? 'NUEVO' : 'de T3', leftOrigin);
      addOriginTag(g, xR, yBase + mdf + 3.2, oz + dRight - 7, cfg.leftBalcony ? 'de T3' : 'NUEVO', rightOrigin);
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
    const stairOrigin = cfg.stairReused ? 'reused' : 'new_mdf';

    addMesh(
      stairGroup,
      new THREE.BoxGeometry(16, mdf, len),
      resolveMat(mats, mats.stairs, stairOrigin),
      0,
      0,
      0,
      {
        fam: 'F3',
        name: cfg.stairReused ? 'Tabla Escalera [DE TU TABLA T3]' : 'Tabla Rampa Larga [MDF NUEVO]',
        dim: `${len.toFixed(1)} × 16.0 × 1.5 cm · ${M.stairAngleDeg.toFixed(0)}°`,
        note:
          cfg.stairMode === 'n2_to_floor'
            ? 'Rampa directa desde la puerta de la cueva (N2) hasta el piso delante de T1 (~59°, 6 peldaños).'
            : cfg.stairMode === 'n2_to_t1'
              ? 'Rampa directa desde T4 (puerta de la cueva) hasta Base T1 (~71°, 5 peldaños, sin sobresalir de la base).'
              : cfg.stairMode === 't1_to_n1'
                ? 'Escalera súper suave (53°) desde Base T1 hasta Plat. Izq. N1. Sale de tu tabla T3.'
                : 'Escalera desde Balcón Izq. N1 hasta la puerta de la cueva (57°). Sale de tu tabla T3.',
        edges,
        xray
      },
      pickable
    );

    const nRungs = M.stairRungs;
    for (let i = 1; i <= nRungs; i++) {
      const zOff = -len / 2 + (len * i) / (nRungs + 1);
      addMesh(
        stairGroup,
        new THREE.BoxGeometry(15.6, mdf, 3.0),
        resolveMat(mats, mats.rung, stairOrigin),
        0,
        mdf,
        zOff,
        {
          fam: 'F3',
          name: `Peldaño Escalera #${i} ${cfg.stairReused ? '[DE TU T3]' : '[MDF NUEVO]'}`,
          dim: '16.0 × 3.0 × 1.5 cm',
          note: 'Atornillar desde la cara inferior de la rampa.',
          edges,
          xray
        },
        pickable
      );
    }

    if (mats.isOrigin) {
      addOriginTag(stairGroup, 0, 5.5, 0, cfg.stairReused ? 'de T3' : 'NUEVO', stairOrigin, 0.66);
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
      const zMid = oz + M.stairZTop + M.stairRun / 2;
      const yMid = M.stairYBot + M.stairRise / 2;
      stairGroup.position.set(ox + M.stairX, yMid, zMid);
    } else {
      stairGroup.position.set(0, M.stairRise / 2 + 1, 0);
    }
    g.add(stairGroup);
  }

  if (famId === 'F4') {
    const yPos = assembledCoords ? M.yN2Bot + mdf / 2 : mdf / 2;
    const zPos = assembledCoords ? oz + cfg.centralDepth / 2 : 0;
    const halfW = cfg.centralW / 4; // 22.5 cm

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
        note: 'Tu primera tabla de 45×40 cm intacta, unida a T5 con 2 listones de pino por debajo.',
        edges,
        xray
      },
      pickable
    );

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
        note: 'La atraviesa el tubo entero de 99.5 cm. Fijar con taco interno (Ø7.0×7 cm) + 3 escuadras en L de 2" por debajo.',
        edges,
        xray
      },
      pickable
    );

    if (assembledCoords) {
      addStopPin(g, ox + cfg.axesX[1], M.yN2Bot, oz + cfg.axesZ[0], cfg.diamRight, mats, 'F4', 7.0);
    }

    if (mats.isOrigin) {
      addOriginTag(g, -halfW - 14, yPos + 3.2, zPos + 16, 'T4', 'reused');
      addOriginTag(g, halfW, yPos + 3.2, zPos + 14, 'T5', 'reused');
    }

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
          note: 'Une T4 y T5 por debajo formando 90 × 40 cm sin cortes.',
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

    // Right wall: circular porthole window (Ø 14 cm) facing the right bed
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
        name: 'Pared Lateral Der. (Ojo de Buey Ø 14 cm) [MDF NUEVO]',
        dim: `${cd}.0 × ${ch}.0 × 1.5 cm`,
        note: 'Ojo de buey circular de Ø 14 cm mirando hacia la cama derecha (ventilación y juego entre gatos).',
        edges,
        xray
      },
      pickable
    );
    rightWall.rotation.y = Math.PI / 2;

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
        note: 'Puerta frontal en arco centrado de 18 × 20 cm.',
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

    // Top Left Bed ("U" border, User's T7 intact: 41.2 × 36.7 cm)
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
        note: 'Usa tu tabla T7 entera sin cortar. Fijar al poste superior con 3 tornillos en triángulo.',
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
      { fam: 'F6', name: 'Borde Lateral Izq. [MDF NUEVO]', dim: `${bD} × ${bh}.0 × 1.5 cm`, edges, xray },
      pickable
    );

    addMesh(
      bedL,
      new THREE.BoxGeometry(mdf, bh, bD),
      resolveMat(mats, mats.bed, 'new_mdf'),
      bW / 2 - mdf / 2,
      mdf + bh / 2,
      0,
      { fam: 'F6', name: 'Borde Lateral Der. [MDF NUEVO]', dim: `${bD} × ${bh}.0 × 1.5 cm`, edges, xray },
      pickable
    );

    addMesh(
      bedL,
      new THREE.BoxGeometry(bW - 2 * mdf, bh, mdf),
      resolveMat(mats, mats.bed, 'new_mdf'),
      0,
      mdf + bh / 2,
      -bD / 2 + mdf / 2,
      { fam: 'F6', name: 'Borde Trasero [MDF NUEVO]', dim: `${(bW - 2 * mdf).toFixed(1)} × ${bh}.0 × 1.5 cm`, edges, xray },
      pickable
    );

    if (mats.isOrigin) {
      addOriginTag(bedL, 0, mdf + bh + 4, bD / 2, 'T7', 'reused');
    }

    // Right Bed ("L" border, User's T6 trimmed once to 35×35 cm)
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
        note: 'Despuntas 10 cm a tu tabla T6 (45×35); ese retazo sirve para el borde trasero.',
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
      { fam: 'F6', name: 'Borde Lateral Der. (Cama "L") [MDF NUEVO]', dim: `${rD}.0 × ${bh}.0 × 1.5 cm`, edges, xray },
      pickable
    );

    addMesh(
      bedR,
      new THREE.BoxGeometry(rW - mdf, bh, mdf),
      resolveMat(mats, mats.bed, 'reused'),
      -mdf / 2,
      mdf + bh / 2,
      -rD / 2 + mdf / 2,
      { fam: 'F6', name: 'Borde Trasero (Cama "L") [RETAZO DE TU T6]', dim: `${(rW - mdf).toFixed(1)} × ${bh}.0 × 1.5 cm`, edges, xray },
      pickable
    );

    if (mats.isOrigin) {
      addOriginTag(bedR, 0, mdf + bh + 4, rD / 2, 'de T6', 'reused');
    }

    if (mats.showHardware) {
      [bedL, bedR].forEach((bg) => {
        for (let k = 0; k < 3; k++) {
          const a = (k * Math.PI * 2) / 3;
          addMesh(bg, new THREE.CylinderGeometry(0.45, 0.45, 2.4, 8), mats.metal, Math.cos(a) * 2.2, 0.5, Math.sin(a) * 2.2, {
            fam: 'F6',
            pickable: false
          });
        }
      });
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

  if (famId === 'F7') {
    const tubeOriginKey = (diam) => (diam >= 8.9 ? 'tube_90' : diam <= 8.35 ? 'tube_83' : 'tube_85');

    const makePost = (h, diam, intDiam, x, yBot, z, label, note, showTag = false) => {
      const rPost = diam / 2;
      const oKey = tubeOriginKey(diam);
      const pG = new THREE.Group();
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
          dim: `Ø ${diam.toFixed(1)} ext / ${intDiam.toFixed(1)} int × ${h.toFixed(1)} cm`,
          note,
          edges,
          xray
        },
        pickable
      );

      if (mats.isOrigin && showTag) {
        addOriginTag(pG, 0, h / 2, rPost + 2.2, h >= 99 ? `Ø${diam.toFixed(1)} ENTERO` : `Ø${diam.toFixed(1)}`, oKey, 0.6);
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
      }

      pG.position.set(x, yBot, z);
      g.add(pG);
    };

    if (assembledCoords) {
      cfg.axesZ.forEach((az, iz) => {
        makePost(
          M.baseToN2H,
          cfg.diamLeft,
          7.2,
          ox + cfg.axesX[0],
          M.yBaseTop,
          oz + az,
          `Tubo Pasante Izq. #${iz + 1} [Tubo 150.5 cm]`,
          'Sube en una sola pieza desde la base atravesando Plat. Izq. N1 hasta T4.',
          iz === 1
        );
      });

      makePost(
        cfg.rightWholeTubeH,
        cfg.diamRight,
        7.0,
        ox + cfg.axesX[1],
        M.yBaseTop,
        oz + cfg.axesZ[0],
        'Tubo 99.5 cm ENTERO (Base → Cama T6)',
        '0 cortes. Atraviesa N1 y T5 con tacos internos + escuadras L y remata en la cama derecha T6.',
        true
      );

      makePost(
        M.baseToN2H,
        cfg.diamRight,
        7.0,
        ox + cfg.axesX[1],
        M.yBaseTop,
        oz + cfg.axesZ[1],
        'Tubo Pasante Der-Frente [Tubo 99.5 #2]',
        '1 solo corte. Atraviesa Plat. Der. N1 y termina bajo T5.',
        true
      );

      makePost(
        cfg.topPostH,
        cfg.diamTop,
        7.5,
        ox + cfg.caveX,
        M.yCaveTop,
        oz + cfg.caveZ,
        'Poste Alto Izq. [Tubo 148.0 cm]',
        'Sale de tu tubo Ø 8.5 cm (sobran 108 cm). Sostiene la cama T7 sobre la cueva.',
        true
      );
    } else {
      const sp = 14;
      makePost(M.baseToN2H, cfg.diamLeft, 7.2, -sp * 1.6, 0, 12, 'Pasante Izq. #1 (Ø 9.0)', 'De tubo 150.5 cm.', true);
      makePost(M.baseToN2H, cfg.diamLeft, 7.2, -sp * 0.7, 0, 12, 'Pasante Izq. #2 (Ø 9.0)', 'De tubo 150.5 cm.', false);
      makePost(cfg.rightWholeTubeH, cfg.diamRight, 7.0, sp * 0.4, 0, 12, 'Tubo 99.5 ENTERO (Ø 8.3)', '0 cortes (Base → Cama T6).', true);
      makePost(M.baseToN2H, cfg.diamRight, 7.0, sp * 1.4, 0, 12, 'Pasante Der-Frente (Ø 8.3)', '1 corte del tubo 99.5 #2.', false);
      makePost(cfg.topPostH, cfg.diamTop, 7.5, 0, 0, -14, 'Poste Alto Cueva (Ø 8.5)', '1 corte del tubo 148.0 cm.', true);
    }
  }

  return g;
}

/**
 * Rebuilds the entire gym scene ('assembled' or 'catalog') for P1, P2, or P3.
 */
export function buildGymScene(rootGroup, dimsGroup, state, mats, M) {
  rootGroup.clear();
  dimsGroup.clear();

  const pickable = [];
  const catalogAnchors = {};
  const { cfg, D } = M;
  const accentColor = cfg.id === 'p4' ? 0xf59e0b : cfg.id === 'p3' ? 0x34d399 : cfg.id === 'p2' ? 0xa78bfa : 0x38bdf8;
  const accentHex = cfg.id === 'p4' ? '#f59e0b' : cfg.id === 'p3' ? '#34d399' : cfg.id === 'p2' ? '#a78bfa' : '#38bdf8';

  if (state.viewMode === 'catalog') {
    const footprints = {
      F1: { w: cfg.width + 10, d: D + 14 },
      F2: { w: cfg.width + 10, d: (cfg.leftBalcony ? D : cfg.centralDepth) + 14 },
      F3: { w: 38, d: Math.max(54, M.stairRun + 22) },
      F4: { w: cfg.centralW + 8, d: 50 },
      F5: { w: 46, d: 46 },
      F6: { w: 96, d: 54 },
      F7: { w: 66, d: 56 }
    };
    const gap = 22;
    const totalSpan = FAMILIES.reduce((acc, f) => acc + footprints[f].w, 0) + gap * (FAMILIES.length - 1);
    let curX = -totalSpan / 2;

    FAMILIES.forEach((fid) => {
      const fp = footprints[fid];
      const cx = curX + fp.w / 2;
      curX += fp.w + gap;

      const fg = buildFamilyGroup(fid, state, mats, M, pickable, false);
      fg.position.set(cx, 0, 0);
      rootGroup.add(fg);

      const isSelected = state.selectedFam === fid;
      const pad = new THREE.Mesh(
        new THREE.PlaneGeometry(fp.w, fp.d),
        new THREE.MeshBasicMaterial({
          color: isSelected ? accentColor : 0x1e293b,
          transparent: true,
          opacity: isSelected ? 0.28 : 0.45
        })
      );
      pad.rotation.x = -Math.PI / 2;
      pad.position.set(cx, 0.05, 0);
      rootGroup.add(pad);

      const padBorder = new THREE.LineSegments(
        new THREE.EdgesGeometry(new THREE.BoxGeometry(fp.w, 0.2, fp.d)),
        new THREE.LineBasicMaterial({ color: isSelected ? accentColor : 0x475569 })
      );
      padBorder.position.set(cx, 0.1, 0);
      rootGroup.add(padBorder);

      const badge = createLabelSprite(fid, '#0f172a', accentHex, accentHex, 1.05);
      badge.position.set(cx, fid === 'F7' ? 66 : fid === 'F3' ? Math.max(45, M.stairRise + 10) : 32, -fp.d / 2 - 4);
      dimsGroup.add(badge);

      catalogAnchors[fid] = {
        target: new THREE.Vector3(cx, 18, 0),
        dist: Math.max(fp.w, fp.d) * 1.45 + 30
      };

      if (state.showDims) {
        const zFront = fp.d / 2 + 5;
        const hw = cfg.width / 2;
        if (fid === 'F1') {
          addDimensionLine(dimsGroup, [cx - hw, 1, zFront], [cx + hw, 1, zFront], 'T1 (45) + T2 (41.4) = 86.4 cm');
          addDimensionLine(dimsGroup, [cx + hw + 5, 1, -D / 2], [cx + hw + 5, 1, D / 2], `${D} cm`, 0xf59e0b);
        } else if (fid === 'F2') {
          const hs = M.hammockSpan / 2;
          addDimensionLine(dimsGroup, [cx - hs, 15, zFront], [cx + hs, 15, zFront], `Hamaca ${M.hammockSpan.toFixed(1)} cm`, 0x10b981);
        } else if (fid === 'F3') {
          addDimensionLine(dimsGroup, [cx + 13, 1, -M.stairRun / 2], [cx + 13, M.stairRise + 1, -M.stairRun / 2], `Sube ${M.stairRise.toFixed(1)} cm`, 0x10b981);
          addDimensionLine(dimsGroup, [cx - 13, 1, -M.stairRun / 2], [cx - 13, 1, M.stairRun / 2], `${M.stairAngleDeg.toFixed(0)}° · L=${M.stairLen.toFixed(1)} cm`, 0xf59e0b);
        } else if (fid === 'F4') {
          addDimensionLine(dimsGroup, [cx - 45, 1, 25], [cx + 45, 1, 25], 'T4 (45) + T5 (45) = 90 cm');
        } else if (fid === 'F5') {
          addDimensionLine(dimsGroup, [cx - 9, 10, 21], [cx + 9, 10, 21], 'Arco + Ojo de Buey Ø14', 0xf59e0b);
        } else if (fid === 'F6') {
          addDimensionLine(dimsGroup, [cx - 45, 1, 22], [cx - 3, 1, 22], 'T7: 41.2×36.7 ("U")');
          addDimensionLine(dimsGroup, [cx + 6, 1, 22], [cx + 42, 1, 22], 'T6: 35×35 ("L")', 0xf59e0b);
        } else if (fid === 'F7') {
          addDimensionLine(dimsGroup, [cx + 28, 0, 12], [cx + 28, cfg.rightWholeTubeH, 12], 'ENTERO: 99.5 cm', 0x34d399);
          addDimensionLine(dimsGroup, [cx - 28, 0, 12], [cx - 28, M.baseToN2H, 12], `Pasantes: ${M.baseToN2H.toFixed(1)} cm`);
        }
      }
    });
  } else {
    // ASSEMBLED VIEW
    FAMILIES.forEach((fid) => {
      const fg = buildFamilyGroup(fid, state, mats, M, pickable, true);
      rootGroup.add(fg);
    });

    if (mats.isXray) {
      const ox = -cfg.width / 2;
      const oz = -D / 2;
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
      const hw = cfg.width / 2;
      const zFrontMax = -D / 2 + M.totalDepthFootprint;
      const zF = zFrontMax + 8;
      const xR = hw + 13;
      addDimensionLine(dimsGroup, [-hw, 1, zF], [hw, 1, zF], 'Base T1+T2: 86.4 cm');
      addDimensionLine(dimsGroup, [xR, 1, -D / 2], [xR, 1, D / 2], `Base ${D} cm`, 0xf59e0b);
      if (M.totalDepthFootprint > D + 0.5) {
        addDimensionLine(
          dimsGroup,
          [-hw - 10, 1, -D / 2],
          [-hw - 10, 1, zFrontMax],
          `Total con rampa: ${M.totalDepthFootprint.toFixed(0)} cm`,
          0x38bdf8
        );
      }
      addDimensionLine(dimsGroup, [xR, 0, -D / 2 - 6], [xR, M.totalH, -D / 2 - 6], `H = ${M.totalH.toFixed(0)} cm`, 0x10b981);
      addDimensionLine(dimsGroup, [-hw - 10, 0, -D / 2], [-hw - 10, M.yN1Top, -D / 2], `N1 ${M.yN1Top.toFixed(0)} cm`);
      addDimensionLine(dimsGroup, [-hw - 10, M.yN1Top, -D / 2], [-hw - 10, M.yN2Top, -D / 2], `N2 ${M.yN2Top.toFixed(0)} cm`, 0xf59e0b);
    }
  }

  return { pickable, catalogAnchors };
}
