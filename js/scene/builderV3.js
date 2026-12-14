import * as THREE from 'three';
import {
  addMesh,
  createBoardWithHoles,
  addStopPin,
  addOriginTag,
  addDimensionLine
} from './primitives.js';
import { resolveMat } from './materials.js';

/**
 * Builds families F1..F7 for V3 ("Cero Cortes de Tubo"):
 * 4 WHOLE UNCUT TUBES (150.5, 152.0, 99.5, 99.5 cm) passing through real circular
 * cutouts in intermediate boards (T6, T2, T4, T3) locked with horizontal stop pins.
 */
export function buildV3FamilyGroup(famId, mats, M, pickable, assembledCoords) {
  const g = new THREE.Group();
  const { cfg } = M;
  const mdf = cfg.mdf;
  const edges = mats.showEdges;
  const xray = !!mats.isXray;
  const ox = cfg.originX;
  const oz = cfg.originZ;
  const [xL, xR] = cfg.axesX; // [10, 55]
  const [zB, zF] = cfg.axesZ; // [16, 33]
  const rHole90 = cfg.diamRear / 2 + 0.15;
  const rHole83 = cfg.diamFront / 2 + 0.15;

  if (famId === 'F1') {
    const y0 = cfg.legH;
    const cx = assembledCoords ? ox + cfg.t1.x : 0;
    const cz = assembledCoords ? oz + cfg.t1.z : 0;

    addMesh(
      g,
      new THREE.BoxGeometry(cfg.t1.w, mdf, cfg.t1.d),
      resolveMat(mats, mats.base, 'reused'),
      cx,
      y0 + mdf / 2,
      cz,
      {
        fam: 'F1',
        name: 'Base — Tabla T1 entera (0 huecos)',
        dim: '65.0 × 45.0 × 1.5 cm',
        note: 'Los 4 tubos enteros nacen sobre T1 atornillados desde abajo a sus tapones de madera.',
        edges,
        xray
      },
      pickable
    );
    if (mats.isOrigin) addOriginTag(g, cx, y0 + mdf + 3.2, cz + cfg.t1.d / 2 - 4, 'T1', 'reused');

    const lx = cfg.t1.w / 2 - 5.5;
    const lz = cfg.t1.d / 2 - 5.5;
    [
      [-lx, -lz],
      [lx, -lz],
      [-lx, lz],
      [lx, lz]
    ].forEach(([dx, dz], idx) => {
      addMesh(
        g,
        new THREE.CylinderGeometry(1.8, 1.4, y0, 14),
        mats.metal,
        cx + dx,
        y0 / 2,
        cz + dz,
        {
          fam: 'F1',
          name: `Pata Elevadora #${idx + 1}`,
          dim: 'Alto 10.0 cm',
          note: 'Despeja 10 cm para barrer y trapear debajo.',
          edges: false
        },
        pickable
      );
    });

    [-16, 16].forEach((dx, idx) => {
      addMesh(
        g,
        new THREE.BoxGeometry(2.5, 5.0, 1.2),
        mats.metal,
        cx + dx,
        y0 + mdf + 2.5,
        cz - cfg.t1.d / 2 + 0.6,
        {
          fam: 'F1',
          name: `Anclaje a Pared Base #${idx + 1}`,
          dim: 'Escuadra L + chazo 1/4"',
          note: 'Ancla la base a la pared trasera.',
          pickable: true
        },
        pickable
      );
    });
  }

  if (famId === 'F2') {
    const cx = assembledCoords ? ox + cfg.t6.x : 0;
    const cz = assembledCoords ? oz + cfg.t6.z : 0;
    const yPos = assembledCoords ? M.yT6Bot + mdf / 2 : mdf / 2;

    const holes = [
      { x: xL - cfg.t6.x, z: zB - cfg.t6.z, r: rHole90 },
      { x: xL - cfg.t6.x, z: zF - cfg.t6.z, r: rHole83 }
    ];
    addMesh(
      g,
      createBoardWithHoles(cfg.t6.w, cfg.t6.d, mdf, holes),
      resolveMat(mats, mats.plat, 'reused'),
      cx,
      yPos,
      cz,
      {
        fam: 'F2',
        name: 'Escalón Flotante N1 — Tabla T6 (2 huecos)',
        dim: '45.0 × 35.0 × 1.5 cm · Huecos Ø9.2 y Ø8.5',
        note: 'Se desliza por los 2 tubos izquierdos enteros (tela doblada en el hueco a presión) y se fija con taco interno de 7 cm + 3 escuadras en L de 2" por debajo (ver Rayos X).',
        edges,
        xray
      },
      pickable
    );
    if (mats.isOrigin) addOriginTag(g, cx + 6, yPos + 3.2, cz + cfg.t6.d / 2 - 2, 'T6', 'reused');

    if (assembledCoords) {
      addStopPin(g, ox + xL, M.yT6Bot, oz + zB, cfg.diamRear, mats, 'F2', 7.2);
      addStopPin(g, ox + xL, M.yT6Bot, oz + zF, cfg.diamFront, mats, 'F2', 7.0);
    }
  }

  if (famId === 'F3') {
    const cx = assembledCoords ? ox + cfg.t2.x : 0;
    const cz = assembledCoords ? oz + cfg.t2.z : 0;
    const yPos = assembledCoords ? M.yN2Bot + mdf / 2 : mdf / 2;

    const holes = [
      { x: xL - cfg.t2.x, z: zB - cfg.t2.z, r: rHole90 },
      { x: xR - cfg.t2.x, z: zB - cfg.t2.z, r: rHole90 },
      { x: xL - cfg.t2.x, z: zF - cfg.t2.z, r: rHole83 },
      { x: xR - cfg.t2.x, z: zF - cfg.t2.z, r: rHole83 }
    ];
    addMesh(
      g,
      createBoardWithHoles(cfg.t2.w, cfg.t2.d, mdf, holes),
      resolveMat(mats, mats.plat, 'reused'),
      cx,
      yPos,
      cz,
      {
        fam: 'F3',
        name: 'Plataforma Central Flotante N2 — Tabla T2 (4 huecos)',
        dim: '64.5 × 41.4 × 1.5 cm · 4 huecos pasantes',
        note: 'Atraviesa los 4 tubos enteros. Se fija a la altura deseada con tacos internos de 7 cm + escuadras en L ocultas por debajo (cero cabeceo) y 2 escuadras atrás a la pared.',
        edges,
        xray
      },
      pickable
    );
    if (mats.isOrigin) addOriginTag(g, cx, yPos + 3.2, cz + cfg.t2.d / 2 - 2, 'T2', 'reused');

    if (assembledCoords) {
      addStopPin(g, ox + xL, M.yN2Bot, oz + zB, cfg.diamRear, mats, 'F3', 7.2);
      addStopPin(g, ox + xR, M.yN2Bot, oz + zB, cfg.diamRear, mats, 'F3', 7.2);
      addStopPin(g, ox + xL, M.yN2Bot, oz + zF, cfg.diamFront, mats, 'F3', 7.0);
      addStopPin(g, ox + xR, M.yN2Bot, oz + zF, cfg.diamFront, mats, 'F3', 7.0);
    }

    [-16, 16].forEach((dx, idx) => {
      addMesh(
        g,
        new THREE.BoxGeometry(2.5, 5.0, 1.2),
        mats.metal,
        cx + dx,
        yPos + mdf / 2 + 2.5,
        cz - cfg.t2.d / 2 + 0.6,
        {
          fam: 'F3',
          name: `Anclaje a Pared N2 #${idx + 1}`,
          dim: 'Escuadra L + chazo 1/4"',
          note: 'Segundo anclaje a pared para rigidez total con 2–3 gatos.',
          pickable: true
        },
        pickable
      );
    });
  }

  if (famId === 'F4') {
    const cx = assembledCoords ? ox + cfg.t3.x : 0;
    const cz = assembledCoords ? oz + cfg.t3.z : 0;
    const yPos = assembledCoords ? M.yT3Bot + mdf / 2 : mdf / 2;

    const holes = [{ x: xR - cfg.t3.x, z: zB - cfg.t3.z, r: rHole90 }];
    addMesh(
      g,
      createBoardWithHoles(cfg.t3.w, cfg.t3.d, mdf, holes),
      resolveMat(mats, mats.bed, 'reused'),
      cx,
      yPos,
      cz,
      {
        fam: 'F4',
        name: 'Plataforma N3 Der. — Tabla T3 (1 hueco)',
        dim: '50.0 × 45.0 × 1.5 cm · 1 hueco Ø9.2',
        note: 'Al frente apoya sobre el tope del tubo entero de 99.5 cm; atrás pasa el tubo entero de 152 cm fijado con taco interno de 7 cm + 3 escuadras en L debajo.',
        edges,
        xray
      },
      pickable
    );
    if (mats.isOrigin) addOriginTag(g, cx + 6, yPos + 3.2, cz + cfg.t3.d / 2 - 2, 'T3', 'reused');

    if (assembledCoords) {
      addStopPin(g, ox + xR, M.yT3Bot, oz + zB, cfg.diamRear, mats, 'F4', 7.2);
    }
  }

  if (famId === 'F5') {
    const cx = assembledCoords ? ox + cfg.t4.x : 0;
    const cz = assembledCoords ? oz + cfg.t4.z : 0;
    const yPos = assembledCoords ? M.yT4Bot + mdf / 2 : mdf / 2;

    const holes = [{ x: xL - cfg.t4.x, z: zB - cfg.t4.z, r: rHole90 }];
    addMesh(
      g,
      createBoardWithHoles(cfg.t4.w, cfg.t4.d, mdf, holes),
      resolveMat(mats, mats.bed, 'reused'),
      cx,
      yPos,
      cz,
      {
        fam: 'F5',
        name: 'Mirador N3 Izq. — Tabla T4 (1 hueco)',
        dim: '45.0 × 40.0 × 1.5 cm · 1 hueco Ø9.2',
        note: 'Al frente apoya sobre el tope del tubo entero de 99.5 cm; atrás pasa el tubo entero de 150.5 cm fijado con taco interno de 7 cm + 3 escuadras en L debajo.',
        edges,
        xray
      },
      pickable
    );
    if (mats.isOrigin) addOriginTag(g, cx - 5, yPos + 3.2, cz + cfg.t4.d / 2 - 2, 'T4', 'reused');

    if (assembledCoords) {
      addStopPin(g, ox + xL, M.yT4Bot, oz + zB, cfg.diamRear, mats, 'F5', 7.2);
    }
  }

  if (famId === 'F6') {
    const t5X = assembledCoords ? ox + cfg.t5.x : -26;
    const t5Z = assembledCoords ? oz + cfg.t5.z : 0;
    const t5Y = assembledCoords ? M.yT5Bot + mdf / 2 : mdf / 2;

    addMesh(
      g,
      new THREE.BoxGeometry(cfg.t5.w, mdf, cfg.t5.d),
      resolveMat(mats, mats.bed, 'reused'),
      t5X,
      t5Y,
      t5Z,
      {
        fam: 'F6',
        name: 'Cama Superior Izq. — Tabla T5 (0 huecos)',
        dim: '45.0 × 40.0 × 1.5 cm',
        note: 'Remata el tubo entero de 150.5 cm (163.5 cm de alto). Atornillar al tapón superior con 3 tornillos en triángulo.',
        edges,
        xray
      },
      pickable
    );

    const t7X = assembledCoords ? ox + cfg.t7.x : 25;
    const t7Z = assembledCoords ? oz + cfg.t7.z : 0;
    const t7Y = assembledCoords ? M.yT7Bot + mdf / 2 : mdf / 2;

    addMesh(
      g,
      new THREE.BoxGeometry(cfg.t7.w, mdf, cfg.t7.d),
      resolveMat(mats, mats.bed, 'reused'),
      t7X,
      t7Y,
      t7Z,
      {
        fam: 'F6',
        name: 'Cama Superior Der. — Tabla T7 (0 huecos)',
        dim: '41.2 × 36.7 × 1.5 cm',
        note: 'Remata el tubo entero de 152.0 cm (165 cm de alto). Atornillar al tapón superior con 3 tornillos en triángulo.',
        edges,
        xray
      },
      pickable
    );

    if (mats.isOrigin) {
      addOriginTag(g, t5X, t5Y + 4, t5Z + cfg.t5.d / 2, 'T5', 'reused');
      addOriginTag(g, t7X, t7Y + 4, t7Z + cfg.t7.d / 2, 'T7', 'reused');
    }
  }

  if (famId === 'F7') {
    const makeWholeTube = (h, diam, intDiam, x, yBot, z, label, note, oKey) => {
      const rPost = diam / 2;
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
          dim: `Ø ${diam.toFixed(1)} ext / ${intDiam.toFixed(1)} int × ${h.toFixed(1)} cm (ENTERO)`,
          note,
          edges,
          xray
        },
        pickable
      );

      if (mats.isOrigin) {
        addOriginTag(pG, 0, h * 0.45, rPost + 2.4, `Ø${diam.toFixed(1)} ENTERO`, oKey, 0.58);
      }

      if (mats.showHardware) {
        const rPlug = intDiam / 2;
        addMesh(pG, new THREE.CylinderGeometry(rPlug, rPlug, 3.8, 18), mats.plug, 0, 2.0, 0, {
          fam: 'F7',
          pickable: false
        });
        addMesh(pG, new THREE.CylinderGeometry(rPlug, rPlug, 3.8, 18), mats.plug, 0, h - 2.0, 0, {
          fam: 'F7',
          pickable: false
        });
      }

      pG.position.set(x, yBot, z);
      g.add(pG);
    };

    if (assembledCoords) {
      makeWholeTube(
        cfg.tubeRearLeftH,
        cfg.diamRear,
        7.2,
        ox + xL,
        M.yBaseTop,
        oz + zB,
        'Tubo 150.5 cm ENTERO (Izq-Atrás)',
        '0 cortes. Atraviesa T6, T2 y T4 y sostiene la cama alta T5.',
        'tube_90'
      );
      makeWholeTube(
        cfg.tubeRearRightH,
        cfg.diamRear,
        7.2,
        ox + xR,
        M.yBaseTop,
        oz + zB,
        'Tubo 152.0 cm ENTERO (Der-Atrás)',
        '0 cortes. Atraviesa T2 y T3 y sostiene la cama alta T7.',
        'tube_90'
      );
      makeWholeTube(
        cfg.tubeFrontH,
        cfg.diamFront,
        7.0,
        ox + xL,
        M.yBaseTop,
        oz + zF,
        'Tubo 99.5 cm #1 ENTERO (Izq-Frente)',
        '0 cortes. Atraviesa T6 y T2 y sostiene la parte frontal de T4.',
        'tube_83'
      );
      makeWholeTube(
        cfg.tubeFrontH,
        cfg.diamFront,
        7.0,
        ox + xR,
        M.yBaseTop,
        oz + zF,
        'Tubo 99.5 cm #2 ENTERO (Der-Frente)',
        '0 cortes. Atraviesa T2 y sostiene la parte frontal de T3.',
        'tube_83'
      );
    } else {
      makeWholeTube(cfg.tubeRearLeftH, cfg.diamRear, 7.2, -21, 0, 6, 'Tubo 150.5 cm ENTERO', '0 cortes (Ø 9.0 / 7.2).', 'tube_90');
      makeWholeTube(cfg.tubeRearRightH, cfg.diamRear, 7.2, -7, 0, 6, 'Tubo 152.0 cm ENTERO', '0 cortes (Ø 9.0 / 7.2).', 'tube_90');
      makeWholeTube(cfg.tubeFrontH, cfg.diamFront, 7.0, 9, 0, 6, 'Tubo 99.5 cm #1 ENTERO', '0 cortes (Ø 8.3 / 7.0).', 'tube_83');
      makeWholeTube(cfg.tubeFrontH, cfg.diamFront, 7.0, 23, 0, 6, 'Tubo 99.5 cm #2 ENTERO', '0 cortes (Ø 8.3 / 7.0).', 'tube_83');
    }
  }

  return g;
}

/**
 * Adds V3 overall 3D dimension lines in Assembled mode.
 */
export function addV3AssembledDimensions(dimsGroup, M) {
  const { cfg } = M;
  const xMin = cfg.originX - 10.5;
  const xMax = cfg.originX + 86;
  const zMin = cfg.originZ;
  const zMax = cfg.originZ + 45;

  addDimensionLine(dimsGroup, [xMin, 1, zMax + 8], [xMax, 1, zMax + 8], `Ancho total ${cfg.width} cm`, 0x34d399);
  addDimensionLine(dimsGroup, [cfg.originX, 1, zMax + 17], [cfg.originX + 65, 1, zMax + 17], 'Base T1: 65 cm');
  addDimensionLine(dimsGroup, [xMax + 10, 1, zMin], [xMax + 10, 1, zMax], 'Fondo 45 cm', 0xf59e0b);
  addDimensionLine(dimsGroup, [xMax + 10, 0, zMin - 6], [xMax + 10, M.totalH, zMin - 6], `H = ${M.totalH.toFixed(0)} cm`, 0x34d399);
  addDimensionLine(dimsGroup, [xMin - 9, 0, zMin], [xMin - 9, M.yN2Top, zMin], `N2 ${M.yN2Top.toFixed(0)} cm`);
  addDimensionLine(dimsGroup, [xMin - 9, M.yN2Top, zMin], [xMin - 9, M.yT4Top, zMin], `N3 ${M.yT4Top.toFixed(0)} cm`, 0xf59e0b);
}
