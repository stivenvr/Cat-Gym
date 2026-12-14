import * as THREE from 'three';
import {
  addMesh,
  createArchWallGeometry,
  createPortholeWallGeometry,
  createBoardWithCircularCutout,
  createAcrylicDomeGroup,
  createHammockGeometry,
  createLabelSprite,
  addDimensionLine
} from './primitives.js';
import { buildV3FamilyGroup, addV3AssembledDimensions } from './builderV3.js';

const FAMILIES = ['F1', 'F2', 'F3', 'F4', 'F5', 'F6', 'F7'];

/**
 * Builds a single family group (F1..F7) either in local catalog coordinates
 * or in assembled coordinates.
 */
function buildFamilyGroup(famId, state, mats, M, pickable, assembledCoords) {
  const g = new THREE.Group();
  const { cfg, D } = M;
  const mdf = cfg.mdf;
  const edges = mats.showEdges;
  const xray = !!mats.isXray;
  const rPost = state.tubeDiam / 2;
  const isV2 = cfg.id === 'v2';

  const ox = -cfg.width / 2;
  const oz = -D / 2;

  if (famId === 'F1') {
    const y0 = cfg.legH;
    addMesh(
      g,
      new THREE.BoxGeometry(cfg.width, mdf, D),
      mats.base,
      0,
      y0 + mdf * 0.5,
      0,
      {
        fam: 'F1',
        name: 'Base Inferior Elevada (MDF 15 mm)',
        dim: `${cfg.width}.0 × ${D}.0 × 1.5 cm`,
        note: 'Tablero único elevado 10 cm sobre patas para barrer y trapear debajo. Anclar a la pared con escuadras traseras para total rigidez con 2–3 gatos.',
        edges,
        xray
      },
      pickable
    );

    // 4 Elevating legs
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
          note: 'Permite limpiar debajo del gimnasio sin moverlo.',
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
          note: 'Ancla el mueble a la pared trasera para soportar saltos simultáneos de varios gatos.',
          pickable: true
        },
        pickable
      );
    });

    // Axis markers in MDF / X-Ray mode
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
    const zL = oz + cfg.centralDepth / 2;
    const xR = ox + cfg.width - cfg.platRightW / 2;
    const zR = 0;

    addMesh(
      g,
      new THREE.BoxGeometry(cfg.platLeftW, mdf, cfg.centralDepth),
      mats.plat,
      xL,
      yBase + mdf / 2,
      zL,
      {
        fam: 'F2',
        name: 'Plataforma Izquierda (N1)',
        dim: `${cfg.platLeftW}.0 × ${cfg.centralDepth}.0 × 1.5 cm`,
        note: 'Sostiene el costado izquierdo de la hamaca y los dos ejes izquierdos.',
        edges,
        xray
      },
      pickable
    );

    addMesh(
      g,
      new THREE.BoxGeometry(cfg.platRightW, mdf, D),
      mats.plat,
      xR,
      yBase + mdf / 2,
      zR,
      {
        fam: 'F2',
        name: 'Plataforma Derecha / Balcón (N1)',
        dim: `${cfg.platRightW}.0 × ${D}.0 × 1.5 cm`,
        note: `Sobresale ${M.balconyFree} cm al frente sin techo encima, creando el balcón de arranque para la escalera.`,
        edges,
        xray
      },
      pickable
    );

    const hamGeo = createHammockGeometry(M.hammockSpan, 36, 9.5);
    addMesh(
      g,
      hamGeo,
      mats.hammock,
      ox + cfg.platLeftW + M.hammockSpan / 2,
      yBase + mdf * 0.7,
      zL,
      {
        fam: 'F2',
        name: isV2 ? 'Hamaca XL de Tela Reforzada' : 'Hamaca de Tela Reforzada',
        dim: `Vano ${M.hammockSpan}.0 × 40.0 cm`,
        note: `Tela peluche doble (${M.hammockSpan + 8} × 38 cm con dobladillo) grapada y reforzada con listoncito bajo los bordes internos de N1.`,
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

    addMesh(
      stairGroup,
      new THREE.BoxGeometry(16, mdf, len),
      mats.stairs,
      0,
      0,
      0,
      {
        fam: 'F3',
        name: 'Tabla Escalera (N1 → N2)',
        dim: `${len.toFixed(1)} × 16.0 × 1.5 cm`,
        note: `Inclinación real: ${M.stairAngleDeg.toFixed(1)}°. Conecta el balcón frontal derecho con la plataforma central.`,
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
        mats.rung,
        0,
        mdf,
        zOff,
        {
          fam: 'F3',
          name: `Peldaño Escalera #${i}`,
          dim: '16.0 × 3.0 × 1.5 cm',
          note: 'Atornillar desde la cara inferior de la rampa.',
          edges,
          xray
        },
        pickable
      );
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

    addMesh(
      g,
      new THREE.BoxGeometry(cfg.width, mdf, cfg.centralDepth),
      mats.plat,
      0,
      yPos,
      zPos,
      {
        fam: 'F4',
        name: 'Plataforma Central (N2)',
        dim: `${cfg.width}.0 × ${cfg.centralDepth}.0 × 1.5 cm`,
        note: isV2
          ? 'Alineada atrás. Sostiene la cueva a la izquierda y los 3 postes triangulares del domo acrílico, manteniendo libre la llegada de la escalera.'
          : 'Alineada atrás. Recibe los 4 postes medios, la cueva a la izquierda y el poste derecho retrasado.',
        edges,
        xray
      },
      pickable
    );

    if (mats.showHardware) {
      const baseZ = assembledCoords ? oz : -cfg.centralDepth / 2;
      if (isV2) {
        cfg.domePosts.forEach((dp) => {
          addMesh(
            g,
            new THREE.CylinderGeometry(1.1, 1.1, mdf + 1.2, 12),
            mats.metal,
            ox + dp.x,
            yPos,
            baseZ + dp.z,
            { fam: 'F4', pickable: false }
          );
        });
      } else {
        addMesh(
          g,
          new THREE.CylinderGeometry(1.1, 1.1, mdf + 1.2, 12),
          mats.metal,
          ox + cfg.bedRightX,
          yPos,
          baseZ + cfg.bedRightZ,
          { fam: 'F4', pickable: false }
        );
      }
    }
  }

  if (famId === 'F5') {
    const cw = cfg.caveW;
    const cd = cfg.caveD;
    const ch = cfg.caveH;
    const caveG = new THREE.Group();

    // Left wall
    addMesh(
      caveG,
      new THREE.BoxGeometry(mdf, ch, cd),
      mats.cave,
      -cw / 2 + mdf / 2,
      ch / 2,
      0,
      {
        fam: 'F5',
        name: 'Pared Lateral Izq. Cueva',
        dim: `${cd}.0 × ${ch}.0 × 1.5 cm`,
        note: 'Cubre la profundidad completa de la cueva.',
        edges,
        xray
      },
      pickable
    );

    // Right wall (V2 has circular porthole window)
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
          name: 'Pared Lateral Der. (Ventana Ø 14 cm)',
          dim: `${cd}.0 × ${ch}.0 × 1.5 cm`,
          note: 'Ojo de buey circular de Ø 14 cm que da luz, ventilación y vista hacia el domo acrílico y la escalera.',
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
          name: 'Pared Lateral Der. Cueva',
          dim: `${cd}.0 × ${ch}.0 × 1.5 cm`,
          note: 'Cubre la profundidad completa de la cueva.',
          edges,
          xray
        },
        pickable
      );
    }

    // Back wall
    addMesh(
      caveG,
      new THREE.BoxGeometry(cw - 2 * mdf, ch, mdf),
      mats.cave,
      0,
      ch / 2,
      -cd / 2 + mdf / 2,
      {
        fam: 'F5',
        name: 'Pared Trasera Cueva',
        dim: `${(cw - 2 * mdf).toFixed(1)} × ${ch}.0 × 1.5 cm`,
        note: 'Encaja entre las dos paredes laterales.',
        edges,
        xray
      },
      pickable
    );

    // Front arch wall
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
        name: 'Pared Frontal Cueva (Arco)',
        dim: `${(cw - 2 * mdf).toFixed(1)} × ${ch}.0 cm (arco 18×20)`,
        note: 'Calar arco simple centrado de 18 cm de ancho por 20 cm de alto.',
        edges,
        xray
      },
      pickable
    );

    // Roof
    addMesh(
      caveG,
      new THREE.BoxGeometry(cw, mdf, cd),
      mats.cave,
      0,
      ch + mdf / 2,
      0,
      {
        fam: 'F5',
        name: 'Techo de Cueva',
        dim: `${cw}.0 × ${cd}.0 × 1.5 cm`,
        note: 'Soporta el poste superior izquierdo en su centro exacto y sirve de escalón intermedio.',
        edges,
        xray
      },
      pickable
    );

    // 4 Pine Corner Reinforcements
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
            note: 'Encolar y atornillar en las 4 esquinas internas para rigidizar el techo.',
            edges: false
          },
          pickable
        );
      });
    }

    if (assembledCoords) {
      caveG.position.set(ox + cfg.caveX, M.yN2Top, oz + cfg.caveZ);
    }
    g.add(caveG);
  }

  if (famId === 'F6') {
    const bh = cfg.bedBorderH;

    // --- Top Left Bed ("U" border, present in both V1 and V2) ---
    const bedL = new THREE.Group();
    const bW = cfg.bedLeftW;
    const bD = cfg.bedLeftD;
    addMesh(
      bedL,
      new THREE.BoxGeometry(bW, mdf, bD),
      mats.bed,
      0,
      mdf / 2,
      0,
      {
        fam: 'F6',
        name: isV2 ? 'Base Cama Mirador XL ("U")' : 'Base Cama Izquierda ("U")',
        dim: `${bW}.0 × ${bD}.0 × 1.5 cm`,
        note: 'Fijar al poste superior izquierdo con 3 tornillos en triángulo para evitar giro.',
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
        note: 'Espuma de densidad media (2 cm) bajo el tapizado de peluche.',
        edges: false
      },
      pickable
    );

    addMesh(
      bedL,
      new THREE.BoxGeometry(mdf, bh, bD),
      mats.bed,
      -bW / 2 + mdf / 2,
      mdf + bh / 2,
      0,
      {
        fam: 'F6',
        name: 'Borde Lateral Izq. Cama Mirador',
        dim: `${bD}.0 × ${bh}.0 × 1.5 cm`,
        note: 'Atornillar desde abajo de la base.',
        edges,
        xray
      },
      pickable
    );

    addMesh(
      bedL,
      new THREE.BoxGeometry(mdf, bh, bD),
      mats.bed,
      bW / 2 - mdf / 2,
      mdf + bh / 2,
      0,
      {
        fam: 'F6',
        name: 'Borde Lateral Der. Cama Mirador',
        dim: `${bD}.0 × ${bh}.0 × 1.5 cm`,
        note: 'Atornillar desde abajo de la base.',
        edges,
        xray
      },
      pickable
    );

    addMesh(
      bedL,
      new THREE.BoxGeometry(bW - 2 * mdf, bh, mdf),
      mats.bed,
      0,
      mdf + bh / 2,
      -bD / 2 + mdf / 2,
      {
        fam: 'F6',
        name: 'Borde Trasero Cama Mirador',
        dim: `${(bW - 2 * mdf).toFixed(1)} × ${bh}.0 × 1.5 cm`,
        note: 'Encaja exacto entre los dos listones laterales.',
        edges,
        xray
      },
      pickable
    );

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
      // --- V2: Acrylic Dome Platform + Transparent Round Capsule ---
      const domeMod = new THREE.Group();
      const holeR = cfg.domeInnerDiam / 2;

      const boardGeo = createBoardWithCircularCutout(cfg.domePlatW, cfg.domePlatD, mdf, holeR, 5.5);
      addMesh(
        domeMod,
        boardGeo,
        mats.plat,
        0,
        mdf / 2,
        0,
        {
          fam: 'F6',
          name: 'Tablero Soporte Domo Acrílico',
          dim: `${cfg.domePlatW}.0 × ${cfg.domePlatD}.0 × 1.5 cm (calado Ø ${cfg.domeInnerDiam} cm)`,
          note: 'Tablero MDF 15 mm con esquinas redondeadas y calado circular para empotrar la cápsula acrílica. Apoyado en 3 postes en triángulo.',
          edges,
          xray
        },
        pickable
      );

      const domeMeta = {
        fam: 'F6',
        name: 'Cama Domo de Acrílico Transparente',
        dim: `Ø ${cfg.domeInnerDiam} cm int · Ø ${cfg.domeFlangeDiam} cm pestaña · Prof. ${cfg.domeDepth} cm`,
        note: 'Semiesfera de acrílico cristalino con pestaña superior atornillada al tablero MDF con 6 tornillos metálicos. Permite ver al gato desde abajo y los lados.'
      };
      const acrylicDome = createAcrylicDomeGroup(
        cfg.domeInnerDiam,
        cfg.domeFlangeDiam,
        cfg.domeDepth,
        mats,
        domeMeta,
        pickable
      );
      acrylicDome.position.y = mdf;
      domeMod.add(acrylicDome);

      if (assembledCoords) {
        bedL.position.set(ox + cfg.caveX, M.yBedLBot, oz + cfg.caveZ);
        domeMod.position.set(ox + cfg.domePlatX, M.yRightBot, oz + cfg.domePlatZ);
      } else {
        bedL.position.set(-29, 0, 0);
        domeMod.position.set(22, cfg.domeDepth + 1, 0);
      }
      g.add(bedL, domeMod);
    } else {
      // --- V1: Right Bed ("L" border) ---
      const bedR = new THREE.Group();
      const rW = cfg.bedRightW;
      const rD = cfg.bedRightD;

      addMesh(
        bedR,
        new THREE.BoxGeometry(rW, mdf, rD),
        mats.bed,
        0,
        mdf / 2,
        0,
        {
          fam: 'F6',
          name: 'Base Cama Derecha ("L")',
          dim: `${rW}.0 × ${rD}.0 × 1.5 cm`,
          note: 'Borde en "L" deja frente y costado izquierdo abiertos para cruzar hacia la cama más alta.',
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
        mats.bed,
        rW / 2 - mdf / 2,
        mdf + bh / 2,
        0,
        {
          fam: 'F6',
          name: 'Borde Lateral Der. (Cama "L")',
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
        mats.bed,
        -mdf / 2,
        mdf + bh / 2,
        -rD / 2 + mdf / 2,
        {
          fam: 'F6',
          name: 'Borde Trasero (Cama "L")',
          dim: `${(rW - mdf).toFixed(1)} × ${bh}.0 × 1.5 cm`,
          note: 'Costado izquierdo abierto para paso fluido.',
          edges,
          xray
        },
        pickable
      );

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
        bedL.position.set(-22, 0, 0);
        bedR.position.set(22, 0, 0);
      }
      g.add(bedL, bedR);
    }
  }

  if (famId === 'F7') {
    const makePost = (h, x, yBot, z, label, note, hasDoubleStudBottom = false) => {
      const pG = new THREE.Group();
      addMesh(
        pG,
        new THREE.CylinderGeometry(rPost, rPost, h, 24),
        mats.post,
        0,
        h / 2,
        0,
        {
          fam: 'F7',
          name: label,
          dim: `Ø ${state.tubeDiam.toFixed(1)} × ${h}.0 cm`,
          note,
          edges,
          xray
        },
        pickable
      );

      if (mats.showHardware) {
        const rPlug = Math.max(1.5, rPost - 1.0);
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
      // 4 Low + 4 Mid aligned posts
      cfg.axesX.forEach((ax, ix) => {
        cfg.axesZ.forEach((az, iz) => {
          const id = ix * 2 + iz + 1;
          makePost(cfg.lowPostH, ox + ax, M.yBaseTop, oz + az, `Poste Bajo #${id}`, 'Conecta Base (F1) con Nivel 1 (F2).', false);
          makePost(
            state.midPostH,
            ox + ax,
            M.yN1Top,
            oz + az,
            `Poste Medio #${id}`,
            'Alineado exactamente sobre el poste bajo con espárrago doble rosca 5/16".',
            true
          );
        });
      });

      // Top Left Post above Cave
      makePost(
        cfg.topPostH,
        ox + cfg.caveX,
        M.yCaveTop,
        oz + cfg.caveZ,
        'Poste Alto Izquierdo',
        'Apoya sobre el centro del techo reforzado de la cueva.'
      );

      if (isV2) {
        // 3 Triangular Dome Support Posts
        cfg.domePosts.forEach((dp) => {
          makePost(
            cfg.domePostH,
            ox + dp.x,
            M.yN2Top,
            oz + dp.z,
            dp.label,
            'Uno de los 3 postes en triángulo que soportan la plataforma del domo acrílico sin balanceo.'
          );
        });
      } else {
        // Single Right High Post in V1
        makePost(
          cfg.topPostH,
          ox + cfg.bedRightX,
          M.yN2Top,
          oz + cfg.bedRightZ,
          'Poste Alto Derecho',
          'Retrasado a Z = 17 cm para despejar la llegada desde la escalera.'
        );
      }
    } else {
      // Clean catalog layout grouped by height
      const sp = Math.max(12.5, state.tubeDiam + 4.5);
      for (let i = 0; i < 4; i++) {
        makePost(cfg.lowPostH, -sp * 1.5 + i * sp * 0.72, 0, 16, `Poste Bajo #${i + 1}`, `4 unidades de ${cfg.lowPostH} cm (Base → N1).`);
      }
      for (let i = 0; i < 4; i++) {
        makePost(
          state.midPostH,
          -sp * 1.5 + i * sp * 0.72,
          0,
          0,
          `Poste Medio #${i + 1}`,
          `4 unidades de ${state.midPostH} cm (N1 → N2).`,
          true
        );
      }
      if (isV2) {
        for (let i = 0; i < 3; i++) {
          makePost(
            cfg.domePostH,
            -sp * 1.1 + i * sp * 0.72,
            0,
            -16,
            `Poste Domo #${i + 1}`,
            `3 unidades de ${cfg.domePostH} cm (soporte triangular del domo acrílico).`
          );
        }
        makePost(cfg.topPostH, sp * 1.25, 0, -16, 'Poste Alto Cama', `1 unidad de ${cfg.topPostH} cm (sobre la cueva).`);
      } else {
        makePost(cfg.topPostH, -sp * 0.6, 0, -16, 'Poste Alto Izquierdo', `2 unidades de ${cfg.topPostH} cm (Camas superiores).`);
        makePost(cfg.topPostH, sp * 0.6, 0, -16, 'Poste Alto Derecho', `2 unidades de ${cfg.topPostH} cm (Camas superiores).`);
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
          F2: { w: 94, d: 56 },
          F3: { w: 54, d: 48 },
          F4: { w: 74, d: 52 },
          F5: { w: 48, d: 52 },
          F6: { w: 108, d: 56 },
          F7: { w: 94, d: 56 }
        }
      : {
          F1: { w: cfg.width + 8, d: D + 14 },
          F2: { w: cfg.width + 8, d: D + 14 },
          F3: { w: 38, d: 52 },
          F4: { w: cfg.width + 8, d: 50 },
          F5: { w: 46, d: 46 },
          F6: { w: isV2 ? 104 : 88, d: 52 },
          F7: { w: isV2 ? 66 : 58, d: 56 }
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

      // Pedestal floor mat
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
            addDimensionLine(dimsGroup, [cx - 44.5, 9, zFront], [cx + 0.5, 9, zFront], 'T4: 45×40');
            addDimensionLine(dimsGroup, [cx + 4.5, 19, zFront], [cx + 39.5, 19, zFront], 'T6: 35×45', 0xf59e0b);
          } else if (fid === 'F3') {
            addDimensionLine(dimsGroup, [cx - 19, 1, zFront], [cx + 19, 1, zFront], 'Refugio 45×40×32', 0x34d399);
          } else if (fid === 'F4') {
            addDimensionLine(dimsGroup, [cx - 32.25, 1, zFront], [cx + 32.25, 1, zFront], 'T2: 64.5 × 41.4 cm');
          } else if (fid === 'F5') {
            addDimensionLine(dimsGroup, [cx - 18.35, 1, zFront], [cx + 18.35, 1, zFront], 'T7: 36.7 × 41.2 cm', 0xf59e0b);
          } else if (fid === 'F6') {
            addDimensionLine(dimsGroup, [cx - 51.5, 1, zFront], [cx - 6.5, 1, zFront], 'T5 Trono 45×40');
            addDimensionLine(dimsGroup, [cx, 18, zFront], [cx + 50, 18, zFront], 'T3 Domo 50×45 (Ø32)', 0xa78bfa);
          } else if (fid === 'F7') {
            addDimensionLine(dimsGroup, [cx - 38.5, 1, zFront], [cx + 38.5, 1, zFront], '16 postes (Ø 9.0 / 8.3 / 8.5)', 0x34d399);
          }
        } else {
          const hw = cfg.width / 2;
          if (fid === 'F1') {
            addDimensionLine(dimsGroup, [cx - hw, 1, zFront], [cx + hw, 1, zFront], `${cfg.width} cm`);
            addDimensionLine(dimsGroup, [cx + hw + 5, 1, -D / 2], [cx + hw + 5, 1, D / 2], `${D} cm`, 0xf59e0b);
            addDimensionLine(dimsGroup, [cx - hw - 5, 0, 0], [cx - hw - 5, cfg.legH + 1.5, 0], 'Patas 10 + 1.5 cm', 0x10b981);
          } else if (fid === 'F2') {
            const hs = M.hammockSpan / 2;
            addDimensionLine(dimsGroup, [cx - hs, 15, zFront], [cx + hs, 15, zFront], `Vano ${M.hammockSpan} cm`, 0x10b981);
            addDimensionLine(dimsGroup, [cx + hw + 5, 13, -D / 2], [cx + hw + 5, 13, D / 2], `Balcón ${D} cm`, 0xf59e0b);
          } else if (fid === 'F3') {
            addDimensionLine(dimsGroup, [cx + 13, 1, -M.stairRun / 2], [cx + 13, M.stairRise + 1, -M.stairRun / 2], `Sube ${M.stairRise.toFixed(1)} cm`, 0x10b981);
            addDimensionLine(dimsGroup, [cx - 13, 1, -M.stairRun / 2], [cx - 13, 1, M.stairRun / 2], `${M.stairAngleDeg.toFixed(0)}° · L=${M.stairLen.toFixed(1)} cm`, 0xf59e0b);
          } else if (fid === 'F4') {
            addDimensionLine(dimsGroup, [cx - hw, 1, 25], [cx + hw, 1, 25], `${cfg.width} cm`);
            addDimensionLine(dimsGroup, [cx + hw + 5, 1, -20], [cx + hw + 5, 1, 20], '40 cm', 0xf59e0b);
          } else if (fid === 'F5') {
            addDimensionLine(dimsGroup, [cx - cfg.caveW / 2, 1, 22], [cx + cfg.caveW / 2, 1, 22], `${cfg.caveW} cm`);
            addDimensionLine(dimsGroup, [cx + cfg.caveW / 2 + 5, 0, 16], [cx + cfg.caveW / 2 + 5, 31.5, 16], '31.5 cm', 0x10b981);
            addDimensionLine(dimsGroup, [cx - 9, 10, 21], [cx + 9, 10, 21], isV2 ? 'Arco + Ventana Ø14' : 'Arco 18×20', 0xf59e0b);
          } else if (fid === 'F6') {
            if (isV2) {
              addDimensionLine(dimsGroup, [cx - 48, 1, 23], [cx - 10, 1, 23], `Mirador ${cfg.bedLeftW}×${cfg.bedLeftD}`);
              addDimensionLine(dimsGroup, [cx - 4, 18, 23], [cx + 48, 18, 23], `Domo Ø ${cfg.domeInnerDiam} cm`, 0xa78bfa);
            } else {
              addDimensionLine(dimsGroup, [cx - 40, 1, 22], [cx - 4, 1, 22], `Izq ${cfg.bedLeftW}×${cfg.bedLeftD} ("U")`);
              addDimensionLine(dimsGroup, [cx + 5, 1, 22], [cx + 39, 1, 22], `Der ${cfg.bedRightW}×${cfg.bedRightD} ("L")`, 0xf59e0b);
            }
          } else if (fid === 'F7') {
            addDimensionLine(dimsGroup, [cx + 28, 0, 16], [cx + 28, cfg.lowPostH, 16], `×4: ${cfg.lowPostH} cm`);
            addDimensionLine(dimsGroup, [cx + 28, 0, 0], [cx + 28, state.midPostH, 0], `×4: ${state.midPostH} cm`, 0xf59e0b);
            addDimensionLine(
              dimsGroup,
              [cx + 28, 0, -16],
              [cx + 28, cfg.topPostH, -16],
              isV2 ? `×3: ${cfg.domePostH} + ×1: ${cfg.topPostH}` : `×2: ${cfg.topPostH} cm`,
              0x10b981
            );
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

    // Vertical red alignment axes in X-Ray mode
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

    // Overall 3D Dimensions
    if (state.showDims) {
      if (isV3) {
        addV3AssembledDimensions(dimsGroup, M);
      } else {
        const hw = cfg.width / 2;
        const zF = D / 2 + 8;
        const xR = hw + 12;
        addDimensionLine(dimsGroup, [-hw, 1, zF], [hw, 1, zF], `Ancho ${cfg.width} cm`);
        addDimensionLine(dimsGroup, [xR, 1, -D / 2], [xR, 1, D / 2], `Fondo ${D} cm`, 0xf59e0b);
        addDimensionLine(dimsGroup, [xR, 0, -D / 2 - 6], [xR, M.totalH, -D / 2 - 6], `H = ${M.totalH.toFixed(0)} cm`, 0x10b981);
        addDimensionLine(dimsGroup, [-hw - 10, 0, -D / 2], [-hw - 10, M.yN1Top, -D / 2], `N1 ${M.yN1Top.toFixed(0)} cm`);
        addDimensionLine(dimsGroup, [-hw - 10, M.yN1Top, -D / 2], [-hw - 10, M.yN2Top, -D / 2], `N2 ${M.yN2Top.toFixed(0)} cm`, 0xf59e0b);
        if (isV2) {
          addDimensionLine(
            dimsGroup,
            [xR, M.yN2Top, oz + cfg.domePlatZ],
            [xR, M.yRightTop, oz + cfg.domePlatZ],
            `Domo ${M.yRightTop.toFixed(0)} cm`,
            0xa78bfa
          );
        }
      }
    }
  }

  return { pickable, catalogAnchors };
}
