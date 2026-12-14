import * as THREE from 'three';
import {
  addMesh,
  createBoardWithCircularCutout,
  createAcrylicDomeGroup,
  addDimensionLine
} from './primitives.js';

/**
 * Builds families F1..F7 for V3 ("Tus Materiales": exact 7 user boards + 16 posts
 * from the 6 real cardboard tubes with real diameters Ø 9.0, 8.3, and 8.5 cm).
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
      mats.base,
      cx,
      y0 + mdf / 2,
      cz,
      {
        fam: 'F1',
        name: 'Base Elevada — Tabla T1 intacta',
        dim: '65.0 × 45.0 × 1.5 cm',
        note: 'Usa tu tabla de 65 × 45 cm sin cortar. Elevada 10 cm para barrer y anclada atrás a la pared.',
        edges,
        xray
      },
      pickable
    );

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
          note: 'Despeja el piso para barrer/trapear sin mover la torre.',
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
          note: 'Fija la base a la pared trasera (junto al 2do anclaje en Nivel 2).',
          pickable: true
        },
        pickable
      );
    });
  }

  if (famId === 'F2') {
    const t4X = assembledCoords ? ox + cfg.t4.x : -22;
    const t4Z = assembledCoords ? oz + cfg.t4.z : -2.5;
    const t4Y = assembledCoords ? M.yT4Bot + mdf / 2 : 8;

    addMesh(
      g,
      new THREE.BoxGeometry(cfg.t4.w, mdf, cfg.t4.d),
      mats.plat,
      t4X,
      t4Y,
      t4Z,
      {
        fam: 'F2',
        name: 'Escalón N1 Izq. — Tabla T4 intacta',
        dim: '45.0 × 40.0 × 1.5 cm',
        note: 'Primer descanso y techo del refugio bajo. Soporta 2 postes de N1 → N2.',
        edges,
        xray
      },
      pickable
    );

    const t6X = assembledCoords ? ox + cfg.t6.x : 22;
    const t6Z = assembledCoords ? oz + cfg.t6.z : 0;
    const t6Y = assembledCoords ? M.yT6Bot + mdf / 2 : 18;

    addMesh(
      g,
      new THREE.BoxGeometry(cfg.t6.w, mdf, cfg.t6.d),
      mats.plat,
      t6X,
      t6Y,
      t6Z,
      {
        fam: 'F2',
        name: 'Balcón N1.5 Der. — Tabla T6 rotada',
        dim: '35.0 × 45.0 × 1.5 cm (tu tabla 45×35)',
        note: 'Escalonada 14 cm arriba de T4 para subir en zig-zag sin escalera. Recibe la columna rascadora larga de 60.5 cm.',
        edges,
        xray
      },
      pickable
    );
  }

  if (famId === 'F3') {
    // Cozy lower den cushion + 2 soft plush curtain walls (zero extra wood)
    const denH = cfg.lowLeftH - 0.6;
    const cx = assembledCoords ? ox + 24 : 0;
    const cz = assembledCoords ? oz + 20 : 0;
    const yFloor = assembledCoords ? M.yBaseTop : 0;

    addMesh(
      g,
      new THREE.BoxGeometry(38, 2.5, 34),
      mats.foam,
      cx,
      yFloor + 1.25,
      cz + 1,
      {
        fam: 'F3',
        name: 'Cojín Refugio Bajo',
        dim: '38.0 × 34.0 × 2.5 cm',
        note: 'Espuma tapizada sobre la base T1 debajo de T4 para formar un escondite acogedor.',
        edges: false
      },
      pickable
    );

    // Back soft curtain
    addMesh(
      g,
      new THREE.BoxGeometry(42, denH, 0.8),
      mats.hammock,
      assembledCoords ? ox + 22.5 : 0,
      yFloor + denH / 2,
      assembledCoords ? oz + 1.0 : -18,
      {
        fam: 'F3',
        name: 'Cortina Trasera Refugio (Tela)',
        dim: `42.0 × ${denH.toFixed(0)} cm`,
        note: 'Tela peluche grapada bajo T4 y a la base T1; crea privacidad tipo cueva sin gastar madera.',
        edges: false,
        xray
      },
      pickable
    );

    // Left soft curtain
    addMesh(
      g,
      new THREE.BoxGeometry(0.8, denH, 36),
      mats.hammock,
      assembledCoords ? ox + 1.0 : -21,
      yFloor + denH / 2,
      assembledCoords ? oz + 19.5 : 0,
      {
        fam: 'F3',
        name: 'Cortina Lateral Izq. Refugio (Tela)',
        dim: `36.0 × ${denH.toFixed(0)} cm`,
        note: 'Cierra el costado izquierdo dejando abiertos frente y derecha para entrada amplia.',
        edges: false,
        xray
      },
      pickable
    );
  }

  if (famId === 'F4') {
    const cx = assembledCoords ? ox + cfg.t2.x : 0;
    const cz = assembledCoords ? oz + cfg.t2.z : 0;
    const yPos = assembledCoords ? M.yN2Bot + mdf / 2 : mdf / 2;

    addMesh(
      g,
      new THREE.BoxGeometry(cfg.t2.w, mdf, cfg.t2.d),
      mats.plat,
      cx,
      yPos,
      cz,
      {
        fam: 'F4',
        name: 'Plataforma Central N2 — Tabla T2 intacta',
        dim: '64.5 × 41.4 × 1.5 cm',
        note: 'Puente estructural principal alineado sobre la base T1. Se ancla también a la pared trasera.',
        edges,
        xray
      },
      pickable
    );

    [-16, 16].forEach((dx, idx) => {
      addMesh(
        g,
        new THREE.BoxGeometry(2.5, 5.0, 1.2),
        mats.metal,
        cx + dx,
        yPos + mdf / 2 + 2.5,
        cz - cfg.t2.d / 2 + 0.6,
        {
          fam: 'F4',
          name: `Anclaje a Pared N2 #${idx + 1}`,
          dim: 'Escuadra L + chazo 1/4"',
          note: 'Segundo anclaje a pared a 85 cm de altura: elimina cualquier balanceo incluso con 3 gatos saltando.',
          pickable: true
        },
        pickable
      );
    });
  }

  if (famId === 'F5') {
    const cx = assembledCoords ? ox + cfg.t7.x : 0;
    const cz = assembledCoords ? oz + cfg.t7.z : 0;
    const yPos = assembledCoords ? M.yN3Bot + mdf / 2 : mdf / 2;

    addMesh(
      g,
      new THREE.BoxGeometry(cfg.t7.w, mdf, cfg.t7.d),
      mats.bed,
      cx,
      yPos,
      cz,
      {
        fam: 'F5',
        name: 'Litera / Mirador N3 — Tabla T7 rotada',
        dim: '36.7 × 41.2 × 1.5 cm (tu tabla 41.2×36.7)',
        note: 'Al mismo nivel del domo acrílico (121 cm). Deja libre toda la zona derecha (23.5 × 41 cm) junto a los 2 postes izquierdos.',
        edges,
        xray
      },
      pickable
    );

    // Cushion placed cleanly to the right of the left posts
    addMesh(
      g,
      new THREE.BoxGeometry(22.0, 2.0, 36.0),
      mats.foam,
      cx + 6.5,
      yPos + mdf / 2 + 1.0,
      cz,
      {
        fam: 'F5',
        name: 'Cojín Acolchado Litera N3',
        dim: '22.0 × 36.0 × 2.0 cm',
        note: 'Colchoneta cómoda al lado de los postes para dormir mirando hacia la habitación.',
        edges: false
      },
      pickable
    );
  }

  if (famId === 'F6') {
    // 1. Top Throne XL (T5: 45 x 40 cm)
    const trono = new THREE.Group();
    addMesh(
      trono,
      new THREE.BoxGeometry(cfg.t5.w, mdf, cfg.t5.d),
      mats.bed,
      0,
      mdf / 2,
      0,
      {
        fam: 'F6',
        name: 'Trono Superior XL — Tabla T5 intacta',
        dim: '45.0 × 40.0 × 1.5 cm',
        note: 'La cama más alta (161 cm) y espaciosa: caben hasta 2 gatos juntos. Apoyada sobre 2 postes alineados con T7.',
        edges,
        xray
      },
      pickable
    );

    addMesh(
      trono,
      new THREE.BoxGeometry(cfg.t5.w - 3.0, 2.5, cfg.t5.d - 3.0),
      mats.foam,
      0,
      mdf + 1.25,
      0,
      {
        fam: 'F6',
        name: 'Espuma Acolchada Trono XL',
        dim: '42.0 × 37.0 × 2.5 cm',
        note: 'Espuma gruesa de 2.5 cm tapizada en peluche suave.',
        edges: false
      },
      pickable
    );

    // 2. Acrylic Dome Module (T3: 50 x 45 cm)
    const domeMod = new THREE.Group();
    const holeOffX = cfg.domeCenterX - cfg.t3.x; // +1.0 cm
    const holeOffZ = cfg.domeCenterZ - cfg.t3.z; // 0.0 cm

    const boardGeo = createBoardWithCircularCutout(
      cfg.t3.w,
      cfg.t3.d,
      mdf,
      cfg.domeInnerDiam / 2,
      5.5,
      holeOffX,
      holeOffZ
    );
    addMesh(
      domeMod,
      boardGeo,
      mats.plat,
      0,
      mdf / 2,
      0,
      {
        fam: 'F6',
        name: 'Tablero Soporte Domo — Tabla T3 (calado Ø 32)',
        dim: '50.0 × 45.0 × 1.5 cm (único calado circular)',
        note: 'Tu tabla de 50 × 45 cm deja márgenes súper sólidos (6.5–10 cm) alrededor del calado Ø 32 cm. Apoyada en 3 postes en triángulo.',
        edges,
        xray
      },
      pickable
    );

    const domeMeta = {
      fam: 'F6',
      name: 'Cama Domo de Acrílico Transparente',
      dim: `Ø ${cfg.domeInnerDiam} cm int · Ø ${cfg.domeFlangeDiam} cm pestaña · Prof. ${cfg.domeDepth} cm`,
      note: 'Semiesfera acrílica transparente empotrada en T3 y atornillada con 6 tornillos metálicos. Deja 20 cm libres por debajo.'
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
      trono.position.set(ox + cfg.t5.x, M.yN4Bot, oz + cfg.t5.z);
      domeMod.position.set(ox + cfg.t3.x, M.yN3Bot, oz + cfg.t3.z);
    } else {
      trono.position.set(-29, 0, 0);
      domeMod.position.set(25, cfg.domeDepth + 1, 0);
    }
    g.add(trono, domeMod);
  }

  if (famId === 'F7') {
    const makePost = (h, diam, intDiam, x, yBot, z, label, note, hasDoubleStudBottom = false) => {
      const rPost = diam / 2;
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
          dim: `Ø ${diam.toFixed(1)} ext / ${intDiam.toFixed(1)} int × ${h.toFixed(1)} cm`,
          note,
          edges,
          xray
        },
        pickable
      );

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
      // Heavy tubes Ø 9.0 / 7.2 (from 150.5 & 152.0 cm)
      [
        [8, 8, 'Poste Base→T4 Tras. Izq.'],
        [8, 33, 'Poste Base→T4 Front. Izq.'],
        [38, 8, 'Poste Base→T4 Tras. Der.']
      ].forEach(([px, pz, lbl]) => {
        makePost(
          cfg.lowLeftH,
          cfg.diamHeavy,
          7.2,
          ox + px,
          M.yBaseTop,
          oz + pz,
          lbl,
          'Sale de tus tubos gruesos Ø 9.0 cm (pared 9 mm).'
        );
      });

      [
        [57, 8, 'Poste Base→T6 Tras.'],
        [57, 33, 'Poste Base→T6 Front.']
      ].forEach(([px, pz, lbl]) => {
        makePost(
          cfg.lowRightH,
          cfg.diamHeavy,
          7.2,
          ox + px,
          M.yBaseTop,
          oz + pz,
          lbl,
          'Sale del tubo 150.5 cm (Ø 9.0 cm).'
        );
      });

      [
        [57, 8, 'Poste T6→T2 Tras.'],
        [57, 33, 'Poste T6→T2 Front.']
      ].forEach(([px, pz, lbl]) => {
        makePost(
          M.midRightH,
          cfg.diamHeavy,
          7.2,
          ox + px,
          M.yT6Top,
          oz + pz,
          lbl,
          'Alineado sobre los postes de T6 con espárrago 5/16".',
          true
        );
      });

      // Long 60.5 cm scratching column T6 -> T3 Dome
      makePost(
        M.longPostH,
        cfg.diamHeavy,
        7.2,
        ox + 78,
        M.yT6Top,
        oz + 7,
        'Columna Rascadora Larga (T6 → Domo)',
        'Sale del tubo 152.0 cm (Ø 9.0 cm): rascador vertical de 60.5 cm para estiramiento completo + 3er apoyo del domo.'
      );

      // Medium tubes Ø 8.3 / 7.0 (from 3 × 99.5 cm)
      [
        [8, 8, 'Poste T4→T2 Tras.'],
        [8, 33, 'Poste T4→T2 Front.']
      ].forEach(([px, pz, lbl]) => {
        makePost(
          M.midLeftH,
          cfg.diamMid,
          7.0,
          ox + px,
          M.yT4Top,
          oz + pz,
          lbl,
          'Sale del Tubo 99.5 cm #1 (Ø 8.3 cm, pared 6.5 mm).',
          true
        );
      });

      [
        [5, 8, 'Poste T2→Litera T7 Tras.'],
        [5, 33, 'Poste T2→Litera T7 Front.']
      ].forEach(([px, pz, lbl]) => {
        makePost(
          cfg.n3PostH,
          cfg.diamMid,
          7.0,
          ox + px,
          M.yN2Top,
          oz + pz,
          lbl,
          'Sale del Tubo 99.5 cm #2 (Ø 8.3 cm).'
        );
      });

      [
        [39, 8, 'Poste Domo Tras. Izq.'],
        [39, 34, 'Poste Domo Front. Izq.']
      ].forEach(([px, pz, lbl]) => {
        makePost(
          cfg.n3PostH,
          cfg.diamMid,
          7.0,
          ox + px,
          M.yN2Top,
          oz + pz,
          lbl,
          'Sale del Tubo 99.5 cm #3 (Ø 8.3 cm): soporte izquierdo del domo.'
        );
      });

      // Top light tube Ø 8.5 / 7.5 (from 148.0 cm)
      [
        [5, 8, 'Poste Trono N4 Tras.'],
        [5, 33, 'Poste Trono N4 Front.']
      ].forEach(([px, pz, lbl]) => {
        makePost(
          cfg.n4PostH,
          cfg.diamTop,
          7.5,
          ox + px,
          M.yN3Top,
          oz + pz,
          lbl,
          'Sale de tu tubo 148.0 cm (Ø 8.5 cm) — te sobran 71 cm intactos.',
          true
        );
      });
    } else {
      // Catalog view: grouped cleanly by your 3 real tube diameters
      const row1 = [
        [cfg.lowLeftH, '32 cm (×3)'],
        [cfg.lowLeftH, '32 cm'],
        [cfg.lowLeftH, '32 cm'],
        [cfg.lowRightH, '46 cm'],
        [cfg.lowRightH, '46 cm'],
        [M.midRightH, `${M.midRightH.toFixed(1)} cm`],
        [M.midRightH, `${M.midRightH.toFixed(1)} cm`],
        [M.longPostH, `${M.longPostH.toFixed(1)} cm (Largo)`]
      ];
      row1.forEach(([h, lbl], i) => {
        makePost(h, cfg.diamHeavy, 7.2, -38.5 + i * 11, 0, 16, `Ø 9.0 — ${lbl}`, 'De tubos 150.5 y 152.0 cm.');
      });

      const row2 = [M.midLeftH, M.midLeftH, cfg.n3PostH, cfg.n3PostH, cfg.n3PostH, cfg.n3PostH];
      row2.forEach((h, i) => {
        makePost(h, cfg.diamMid, 7.0, -27.5 + i * 11, 0, -2, `Ø 8.3 — ${h.toFixed(1)} cm`, 'De los 3 tubos de 99.5 cm.');
      });

      [cfg.n4PostH, cfg.n4PostH].forEach((h, i) => {
        makePost(h, cfg.diamTop, 7.5, -7 + i * 14, 0, -18, `Ø 8.5 — ${h.toFixed(1)} cm`, 'Del tubo 148.0 cm (sobran 71 cm).');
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
  const xMin = cfg.originX - 5;
  const xMax = cfg.originX + 84;
  const zMin = cfg.originZ;
  const zMax = cfg.originZ + 45;

  addDimensionLine(dimsGroup, [xMin, 1, zMax + 8], [xMax, 1, zMax + 8], `Ancho total ${cfg.width} cm`, 0x34d399);
  addDimensionLine(dimsGroup, [cfg.originX, 1, zMax + 17], [cfg.originX + 65, 1, zMax + 17], 'Base T1: 65 cm');
  addDimensionLine(dimsGroup, [xMax + 10, 1, zMin], [xMax + 10, 1, zMax], 'Fondo 45 cm', 0xf59e0b);
  addDimensionLine(dimsGroup, [xMax + 10, 0, zMin - 6], [xMax + 10, M.totalH, zMin - 6], `H = ${M.totalH.toFixed(0)} cm`, 0x34d399);
  addDimensionLine(dimsGroup, [xMin - 9, 0, zMin], [xMin - 9, M.yN2Top, zMin], `N2 ${M.yN2Top.toFixed(0)} cm`);
  addDimensionLine(dimsGroup, [xMin - 9, M.yN2Top, zMin], [xMin - 9, M.yN3Top, zMin], `N3 ${M.yN3Top.toFixed(0)} cm`, 0xa78bfa);
}
