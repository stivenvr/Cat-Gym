import * as THREE from 'three';
import { addMesh, addOriginTag, addDimensionLine } from './primitives.js';
import { resolveMat } from './materials.js';

/**
 * Builds families F1..F7 for clean V3 ("Solo Tus Materiales"):
 * strictly the user's 7 intact boards (0 cuts) + 11 posts from their real tubes
 * (Ø 9.0, Ø 8.3, Ø 8.5 cm) + 4 elevating legs (10 cm) + rear wall brackets.
 */
export function buildV3FamilyGroup(famId, mats, M, pickable, assembledCoords) {
  const g = new THREE.Group();
  const { cfg } = M;
  const mdf = cfg.mdf;
  const edges = mats.showEdges;
  const xray = !!mats.isXray;
  const ox = cfg.originX;
  const oz = cfg.originZ;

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
        name: 'Base — Tabla T1 entera',
        dim: '65.0 × 45.0 × 1.5 cm',
        note: 'Tu tabla de 65 × 45 cm sin ningún corte, elevada 10 cm sobre 4 patas y anclada a la pared trasera.',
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
          note: 'Permite barrer y trapear debajo sin mover el gimnasio.',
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

    addMesh(
      g,
      new THREE.BoxGeometry(cfg.t6.w, mdf, cfg.t6.d),
      resolveMat(mats, mats.plat, 'reused'),
      cx,
      yPos,
      cz,
      {
        fam: 'F2',
        name: 'Escalón Nivel 1 — Tabla T6 entera',
        dim: '45.0 × 35.0 × 1.5 cm',
        note: 'Tu tabla de 45 × 35 cm intacta como primer escalón y descanso a 45 cm de altura.',
        edges,
        xray
      },
      pickable
    );
    if (mats.isOrigin) addOriginTag(g, cx, yPos + 3.2, cz + cfg.t6.d / 2 - 2, 'T6', 'reused');
  }

  if (famId === 'F3') {
    const cx = assembledCoords ? ox + cfg.t2.x : 0;
    const cz = assembledCoords ? oz + cfg.t2.z : 0;
    const yPos = assembledCoords ? M.yN2Bot + mdf / 2 : mdf / 2;

    addMesh(
      g,
      new THREE.BoxGeometry(cfg.t2.w, mdf, cfg.t2.d),
      resolveMat(mats, mats.plat, 'reused'),
      cx,
      yPos,
      cz,
      {
        fam: 'F3',
        name: 'Plataforma Central N2 — Tabla T2 entera',
        dim: '64.5 × 41.4 × 1.5 cm',
        note: 'Tu tabla de 64.5 × 41.4 cm alineada sobre la base T1. Apoya sobre los 2 rascadores largos de 72 cm a la derecha y se ancla atrás a la pared.',
        edges,
        xray
      },
      pickable
    );
    if (mats.isOrigin) addOriginTag(g, cx, yPos + 3.2, cz + cfg.t2.d / 2 - 2, 'T2', 'reused');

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
          note: 'Segundo anclaje a pared a 85 cm para rigidez total con 2–3 gatos.',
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

    addMesh(
      g,
      new THREE.BoxGeometry(cfg.t3.w, mdf, cfg.t3.d),
      resolveMat(mats, mats.bed, 'reused'),
      cx,
      yPos,
      cz,
      {
        fam: 'F4',
        name: 'Plataforma Amplia N2.5 — Tabla T3 entera',
        dim: '50.0 × 45.0 × 1.5 cm',
        note: 'Tu tabla de 50 × 45 cm sin cortar ni calar. Descanso amplio alineado sobre los 2 ejes derechos.',
        edges,
        xray
      },
      pickable
    );
    if (mats.isOrigin) addOriginTag(g, cx, yPos + 3.2, cz + cfg.t3.d / 2 - 2, 'T3', 'reused');
  }

  if (famId === 'F5') {
    const cx = assembledCoords ? ox + cfg.t4.x : 0;
    const cz = assembledCoords ? oz + cfg.t4.z : 0;
    const yPos = assembledCoords ? M.yT4Bot + mdf / 2 : mdf / 2;

    addMesh(
      g,
      new THREE.BoxGeometry(cfg.t4.w, mdf, cfg.t4.d),
      resolveMat(mats, mats.bed, 'reused'),
      cx,
      yPos,
      cz,
      {
        fam: 'F5',
        name: 'Mirador N3 Izq. — Tabla T4 entera',
        dim: '45.0 × 40.0 × 1.5 cm',
        note: 'Tu primera tabla de 45 × 40 cm a 122 cm de altura, con 38 cm libres hasta la cama superior.',
        edges,
        xray
      },
      pickable
    );
    if (mats.isOrigin) addOriginTag(g, cx, yPos + 3.2, cz + cfg.t4.d / 2 - 2, 'T4', 'reused');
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
        name: 'Cama Superior Izq. — Tabla T5 entera',
        dim: '45.0 × 40.0 × 1.5 cm',
        note: 'Tu segunda tabla de 45 × 40 cm en el punto más alto (161.5 cm). Fijar con 3 tornillos en triángulo.',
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
        name: 'Cama Superior Der. — Tabla T7 entera',
        dim: '41.2 × 36.7 × 1.5 cm',
        note: 'Tu tabla de 41.2 × 36.7 cm como segunda cama alta independiente (154.5 cm).',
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
    const tubeOriginKey = (diam) => (diam >= 8.9 ? 'tube_90' : diam <= 8.35 ? 'tube_83' : 'tube_85');

    const makePost = (h, diam, intDiam, x, yBot, z, label, note, hasDoubleStudBottom = false, showTag = false) => {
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
      // 1-2. Base -> T6 left (2 × 32.0 cm, Ø 9.0)
      [
        [10, 11, 'Poste Bajo Izq. Tras. (T1→T6)', false],
        [10, 32, 'Poste Bajo Izq. Front. (T1→T6)', true]
      ].forEach(([px, pz, lbl, tag]) => {
        makePost(
          cfg.lowLeftH,
          cfg.diamHeavy,
          7.2,
          ox + px,
          M.yBaseTop,
          oz + pz,
          lbl,
          'Sale de tus tubos gruesos Ø 9.0 cm (150.5 y 152.0 cm).',
          false,
          tag
        );
      });

      // 3-4. Base -> T2 right LONG SCRATCHING COLUMNS (2 × 72.0 cm, Ø 9.0)
      [
        [55, 11, 'Poste Rascador Largo Tras. (T1→T2)', false],
        [55, 32, 'Poste Rascador Largo Front. (T1→T2)', true]
      ].forEach(([px, pz, lbl, tag]) => {
        makePost(
          M.longRightH,
          cfg.diamHeavy,
          7.2,
          ox + px,
          M.yBaseTop,
          oz + pz,
          lbl,
          'Rascador largo de 72 cm continuo desde la base (tubos Ø 9.0 cm, pared 9 mm).',
          false,
          tag
        );
      });

      // 5-6. T6 -> T2 left (2 × 38.5 cm, Ø 8.3)
      [
        [10, 11, 'Poste Medio Izq. Tras. (T6→T2)', false],
        [10, 32, 'Poste Medio Izq. Front. (T6→T2)', true]
      ].forEach(([px, pz, lbl, tag]) => {
        makePost(
          M.midLeftH,
          cfg.diamMid,
          7.0,
          ox + px,
          M.yT6Top,
          oz + pz,
          lbl,
          'Sale del Tubo 99.5 cm #1 (Ø 8.3 cm). Alineado con espárrago 5/16".',
          true,
          tag
        );
      });

      // 7-8. T2 -> T3 right (2 × 30.5 cm, Ø 8.3)
      [
        [55, 11, 'Poste Der. Tras. (T2→T3)', false],
        [55, 32, 'Poste Der. Front. (T2→T3)', true]
      ].forEach(([px, pz, lbl, tag]) => {
        makePost(
          cfg.n25RightH,
          cfg.diamMid,
          7.0,
          ox + px,
          M.yN2Top,
          oz + pz,
          lbl,
          'Sale del Tubo 99.5 cm #2 (Ø 8.3 cm). Alineado sobre las columnas de 72 cm.',
          true,
          tag
        );
      });

      // 9. T2 -> T4 left central (1 × 35.5 cm, Ø 8.3)
      makePost(
        cfg.n3LeftH,
        cfg.diamMid,
        7.0,
        ox + cfg.t4.x,
        M.yN2Top,
        oz + cfg.t4.z,
        'Poste Mirador Izq. (T2→T4)',
        'Sale del Tubo 99.5 cm #2 (Ø 8.3 cm). Centrado bajo T4.',
        false,
        true
      );

      // 10. T4 -> T5 top left (1 × 38.0 cm, Ø 8.5)
      makePost(
        cfg.topLeftH,
        cfg.diamTop,
        7.5,
        ox + cfg.t5.x,
        M.yT4Top,
        oz + cfg.t5.z,
        'Poste Cama Alta Izq. (T4→T5)',
        'Sale de tu tubo 148.0 cm (Ø 8.5 cm). Alineado con espárrago sobre el poste de T4.',
        true,
        true
      );

      // 11. T3 -> T7 top right (1 × 36.0 cm, Ø 8.5)
      makePost(
        cfg.topRightH,
        cfg.diamTop,
        7.5,
        ox + cfg.t7.x,
        M.yT3Top,
        oz + cfg.t7.z,
        'Poste Cama Alta Der. (T3→T7)',
        'Sale de tu tubo 148.0 cm (Ø 8.5 cm). Quedan 74 cm de tubo sobrantes.',
        false,
        true
      );
    } else {
      // Catalog view: 11 posts grouped cleanly by real diameter
      const heavy = [
        [cfg.lowLeftH, '32 cm'],
        [cfg.lowLeftH, '32 cm'],
        [M.longRightH, `${M.longRightH.toFixed(0)} cm (Largo)`],
        [M.longRightH, `${M.longRightH.toFixed(0)} cm (Largo)`]
      ];
      heavy.forEach(([h, lbl], i) => {
        makePost(h, cfg.diamHeavy, 7.2, -21 + i * 14, 0, 16, `Ø 9.0 — ${lbl}`, 'De tubos 150.5 y 152.0 cm.', false, i === 0);
      });

      const mid = [M.midLeftH, M.midLeftH, cfg.n25RightH, cfg.n25RightH, cfg.n3LeftH];
      mid.forEach((h, i) => {
        makePost(h, cfg.diamMid, 7.0, -24 + i * 12, 0, -2, `Ø 8.3 — ${h.toFixed(1)} cm`, 'De 2 tubos de 99.5 cm (el 3ro queda entero).', false, i === 0);
      });

      [cfg.topLeftH, cfg.topRightH].forEach((h, i) => {
        makePost(h, cfg.diamTop, 7.5, -7 + i * 14, 0, -18, `Ø 8.5 — ${h.toFixed(0)} cm`, 'Del tubo 148.0 cm (sobran 74 cm).', false, i === 0);
      });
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
